@echo off
setlocal
echo ===============================
echo  Limpando node_modules, lock e .next
echo ===============================

REM Verifica e remove a pasta node_modules
if exist "node_modules" (
    echo Removendo node_modules...
    rmdir /s /q "node_modules"
    echo node_modules removida.
) else (
    echo Pasta node_modules nao encontrada.
)

REM Verifica e remove o arquivo package-lock.json
if exist "package-lock.json" (
    echo Removendo package-lock.json...
    del /f /q "package-lock.json"
    echo Arquivo package-lock.json removido.
) else (
    echo Arquivo package-lock.json nao encontrado.
)

REM Verifica e remove a pasta .next
if exist ".next" (
    echo Removendo .next...
    rmdir /s /q ".next"
    echo .next removida.
) else (
    echo Pasta .next nao encontrada.
)

echo ===============================
echo       Operacao concluida!
echo ===============================
pause
endlocal
