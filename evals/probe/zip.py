"""Builds the probe skill zips into tmp/probe/: tm-probe.zip as written (a 201-character description)
and tm-probe-200.zip with the description cut below 200. Usage: python evals/probe/zip.py"""
import pathlib
import zipfile

here = pathlib.Path(__file__).resolve().parent
skill = here / 'tm-probe'
out = here.parents[1] / 'tmp' / 'probe'
out.mkdir(parents=True, exist_ok=True)

for name, cut in (('tm-probe.zip', False), ('tm-probe-200.zip', True)):
    with zipfile.ZipFile(out / name, 'w', zipfile.ZIP_DEFLATED) as archive:
        for path in sorted(skill.rglob('*')):
            if path.is_dir():
                continue
            arcname = path.relative_to(skill.parent).as_posix()
            data = path.read_bytes()
            if cut and path.name == 'SKILL.md':
                data = data.replace(b'environment or its sandbox.', b'environment or sandbox.')
            archive.writestr(arcname, data)
    print(out / name)
