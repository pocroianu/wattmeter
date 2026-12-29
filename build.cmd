@echo off
setlocal
cd /d "%~dp0" || exit /b 1
set "blood=..\.toolchain\bin\blood.exe"
"%blood%" check || exit /b 1
"%blood%" test --engine vm || exit /b 1
"%blood%" build --emit-ir -o ir || exit /b 1
dir /b ir\*.ll > ir\files.rsp
cd ir || exit /b 1
..\..\.llvm\bin\clang.exe -Wno-override-module @files.rsp -o ..\wattmeter.exe -lws2_32 -lbcrypt -lntdll -luserenv -lsynchronization || exit /b 1
