"""Optional end-to-end offline audio check. Needs Python 3 and FFmpeg."""
from pathlib import Path
import hashlib, json, base64, re, subprocess, wave
root = Path(__file__).resolve().parents[1]
version = json.loads((root/'package.json').read_text(encoding='utf8'))['version']
s = (root/f'dist/DeadFlight-v{version}.html').read_text(encoding='utf8')
def payload(name):
    return json.loads(re.search(r'^const '+name+r'=(.*);$', s, re.M)[1])
def readfile(k):
    return json.loads((root/k).read_text(encoding='utf8'))
bank, details, files = [payload(i) for i in ('soundbank', 'aircraftSamples', 'files13')]
manifest = readfile('assets/audio/manifest.json')
assert hashlib.sha256(base64.b64decode(bank['APDisconnect'])).hexdigest()=='ce486f94393b90832f4db77bc8ecccb00ea323e46b64c85c991cbce9393f4c0b'
assert details['APDisconnect'][1:4]==[2,22050,52993] and 'baapdis' not in files
assert set(bank) == set(manifest['clips'])
assert set(files) == set(readfile('assets/night/index.json'))
for key, path in manifest['clips'].items():
    with wave.open(str(root/path),'rb') as track:
        pcm = base64.b64decode(bank[key],validate=True)
        assert pcm == track.readframes(track.getnframes()) and len(pcm)>0,key
        if key in details:
            assert details[key][1:4] == [track.getnchannels(),track.getframerate(),track.getnframes()],key
for key, filename in readfile('assets/night/index.json').items():
    data = base64.b64decode(files[key],validate=True)
    assert data == (root/'assets/night'/filename).read_bytes(), key
    out = subprocess.run(['ffmpeg','-v','error','-xerror','-i','pipe:0','-f','s16le','-ac','1','-ar','32000','pipe:1'],input=data,check=True,stdout=subprocess.PIPE).stdout
    assert len(out)>1600 and any(out),key
    print(f'{key:14s} {len(out)/64000:.2f} s')
print(f'Passed {len(bank)} PCM comparisons and {len(files)} MP3 decodes.')
