@echo off
setlocal

REM Check if JAVA_HOME is set
if "%JAVA_HOME%"=="" (
    echo Error: JAVA_HOME is not set
    echo Please set JAVA_HOME to your JDK installation directory
    exit /b 1
)

REM Check if Java exists
if not exist "%JAVA_HOME%\bin\java.exe" (
    echo Error: Java not found at %JAVA_HOME%\bin\java.exe
    exit /b 1
)

REM Set Maven home to a local directory
set MAVEN_HOME=%~dp0.mvn\apache-maven-3.9.5
set MAVEN_CMD_LINE_ARGS=%*

REM Check if Maven exists, if not download it
if not exist "%MAVEN_HOME%\bin\mvn.cmd" (
    echo Maven not found, downloading...
    if not exist "%~dp0.mvn" mkdir "%~dp0.mvn"
    
    REM Download Maven using PowerShell
    powershell -Command "& { $ProgressPreference = 'SilentlyContinue'; Invoke-WebRequest -Uri 'https://archive.apache.org/dist/maven/maven-3/3.9.5/binaries/apache-maven-3.9.5-bin.zip' -OutFile '%~dp0.mvn\maven.zip' }"
    
    REM Extract Maven
    powershell -Command "& { Expand-Archive -Path '%~dp0.mvn\maven.zip' -DestinationPath '%~dp0.mvn' -Force }"
    
    REM Clean up
    del "%~dp0.mvn\maven.zip"
)

REM Run Maven
"%MAVEN_HOME%\bin\mvn.cmd" %MAVEN_CMD_LINE_ARGS%
