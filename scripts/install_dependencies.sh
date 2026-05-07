#!/bin/bash

curl -fsSL https://rpm.nodesource.com/setup_20.x | sudo bash -

sudo dnf install -y nodejs

cd /home/ec2-user/react-app

npm install