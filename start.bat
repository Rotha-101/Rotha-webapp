@echo off
title Chea Rotha Webapp Dev Server
echo ====================================================
echo Starting chearotha.dev local stack...
echo ====================================================
powershell -ExecutionPolicy Bypass -File "%~dp0start-dev.ps1"
pause
