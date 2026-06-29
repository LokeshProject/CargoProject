#!/bin/bash
source /home/ec2-user/.bash_profile

#Move To Source Directory
cd /opt/reactapp/source_code/cargo

# install dependencies
npm install --legacy-peer-deps

# build react app
npm run build

if test -f ./build/index.html; then
    echo "Build Success"
    
    cp -R ./build/* /opt/reactapp/build/cargo
    
    echo "Restart Web Server"
    
    sudo systemctl restart nginx
fi