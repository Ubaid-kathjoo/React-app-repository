#!/bin/bash

cd /home/ec2-user/react-app

pkill node || true

nohup npm run dev -- --host 0.0.0.0 > app.log 2>&1 &