#!/bin/sh
# 히어로 영상: 원본(_source/video)에서 워터마크를 잘라내고 4번째 장면(배관 조이기, 8.5~11초)을 뺀다.
# 결과 11.5초 (물방울 → 청음 탐지 → 열화상 → 미장 마감)
set -e
cut_video() { # 이름 크롭 가로 세로
  F="crop=$2,scale=$3:$4:flags=lanczos,select='not(between(n,204,263))',setpts=N/24/TB"
  ffmpeg -v error -y -i "_source/video/$1.mp4" -vf "$F" -r 24 -an -c:v libx264 -preset slow -b:v 2200k -maxrate 3500k -bufsize 6000k -pix_fmt yuv420p -movflags +faststart "public/video/$1.mp4"
  ffmpeg -v error -y -i "_source/video/$1.mp4" -vf "$F" -r 24 -an -c:v libvpx-vp9 -crf 34 -b:v 1500k -row-mt 1 -cpu-used 2 -pix_fmt yuv420p "public/video/$1.webm"
}
cut_video hero 1776:999:72:0 1920 1080
cut_video hero-mobile 1000:1778:10:40 1080 1920
