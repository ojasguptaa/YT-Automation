"""Windows puts programs without a window into a slow, power-saving mode. This asks for normal speed, only for the programs
of this video workshop (node/python started from tools/ and everything they start). Nothing permanent: it ends with each program.
usage: python tools/fullspeed.py [minutes]"""
import ctypes as C, ctypes.wintypes as W, sys, time
import psutil
k = C.WinDLL('kernel32', use_last_error=True)
k.OpenProcess.restype = W.HANDLE; k.OpenProcess.argtypes = [W.DWORD, W.BOOL, W.DWORD]; k.CloseHandle.argtypes = [W.HANDLE]
class T(C.Structure): _fields_ = [('Version', W.ULONG), ('ControlMask', W.ULONG), ('StateMask', W.ULONG)]
k.SetProcessInformation.argtypes = [W.HANDLE, C.c_int, C.c_void_p, W.DWORD]
def fast(pid):
    h = k.OpenProcess(0x0200 | 0x1000, False, pid)
    if not h: return False
    t = T(1, 1, 0); ok = k.SetProcessInformation(h, 4, C.byref(t), C.sizeof(t)); k.CloseHandle(h); return bool(ok)
seen, end = {}, time.time() + 60 * float(sys.argv[1] if len(sys.argv) > 1 else 600)
while time.time() < end:
    now = {}
    for p in psutil.process_iter(['pid', 'name', 'create_time']):
        if (p.info['name'] or '').lower() not in ('node.exe', 'python.exe'): continue
        try:
            if not any(a.replace('\\', '/').startswith('tools/') for a in p.cmdline()[1:3]): continue
            for q in [p, *p.children(recursive=True)]: now[(q.pid, q.create_time())] = q
        except psutil.Error: pass
    for key, q in now.items():
        if key in seen: continue
        try: seen[key] = fast(q.pid); print(time.strftime('%H:%M:%S'), q.name(), q.pid, seen[key], flush=True)
        except psutil.Error: pass
    time.sleep(3)
