@echo off
copy /Y "C:\Users\ACCED\Desktop\HASEEN.mp4" "C:\Users\ACCED\Desktop\ANIMATION\romantic-surprise\assets\music.mp4"
if %errorlevel% neq 0 (
    echo Failed to copy file.
    exit /b %errorlevel%
)
echo File copied successfully.
