@echo off
echo ============================================
echo PFI Static Site - Asset Setup
echo ============================================

:: Create directories
if not exist "images" mkdir images
if not exist "fonts" mkdir fonts

echo.
echo Copying images...
copy /Y "..\original\pfitech.it\wp-content\uploads\2023\11\PFI-1.png" "images\PFI-1.png"
copy /Y "..\original\pfitech.it\wp-content\uploads\2023\11\PFI-61.png" "images\PFI-61.png"
copy /Y "..\original\pfitech.it\wp-content\uploads\2024\05\Screenshot-2024-05-21-alle-10.50.44.png" "images\factory.png"
copy /Y "..\original\pfitech.it\wp-content\uploads\2024\05\shutterstock_1931723027-scaled.jpg" "images\hero-bg.jpg"
copy /Y "..\original\i.ytimg.com\vi_webp\22QpSPZKvN8\sddefault.webp" "images\aerial-factory.webp"

echo.
echo Copying fonts...
copy /Y "..\original\pfitech.it\wp-content\uploads\elementor\google-fonts\fonts\montserrat-jtusjig1_i6t8kchkm459w1hyzbi.woff2" "fonts\montserrat-bold.woff2"
copy /Y "..\original\pfitech.it\wp-content\uploads\elementor\google-fonts\fonts\montserrat-jtusjig1_i6t8kchkm459wdhyzbi.woff2" "fonts\montserrat-semibold.woff2"
copy /Y "..\original\pfitech.it\wp-content\uploads\elementor\google-fonts\fonts\montserrat-jtusjig1_i6t8kchkm459wlhyw.woff2" "fonts\montserrat-regular.woff2"
copy /Y "..\original\pfitech.it\wp-content\uploads\elementor\google-fonts\fonts\poppins-pxibyp8kv8jhgfvrldz8z1xlfq.woff2" "fonts\poppins-light.woff2"
copy /Y "..\original\pfitech.it\wp-content\uploads\elementor\google-fonts\fonts\poppins-pxibyp8kv8jhgfvrlej6z1xlfq.woff2" "fonts\poppins-regular.woff2"

echo.
echo ============================================
echo Setup complete! Open index.html in browser.
echo ============================================
pause
