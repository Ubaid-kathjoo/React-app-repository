#!/bin/bash

curl -fsSL https://rpm.nodesource.com/setup_20.x | bash -
dnf install -y nodejs

cd /home/ec2-user/react-app

sudo chown -R ec2-user:ec2-user /home/ec2-user/react-app

npm install