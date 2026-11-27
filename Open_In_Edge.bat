@echo off
start msedge "%~dp0index.html" || start chrome "%~dp0index.html" || start "" "%~dp0index.html"
