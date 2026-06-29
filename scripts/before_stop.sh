#!/bin/bash

#create our working directory if it doesnt exist
DIR="/opt/reactapp/source_code/cargo"
if [ -d "$DIR" ]; then
  echo "${DIR} exists"
else
  echo "Creating ${DIR} directory"
  mkdir ${DIR}
fi