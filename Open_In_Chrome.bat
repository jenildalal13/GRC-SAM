@echo off
start chrome "%~dp0index.html" || start msedge "%~dp0index.html" || start "" "%~dp0index.html"
