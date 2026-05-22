#!/bin/bash
# This script creates placeholder images for projects

mkdir -p /home/claude/zakaria-portfolio/public/images/projects

for i in 1 2 3 4 5 6 7 8; do
  cat > "/home/claude/zakaria-portfolio/public/images/projects/project-${i}.svg" << EOF
<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g${i}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#1a0a2e"/>
      <stop offset="100%" style="stop-color:#0f0a1a"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#g${i})"/>
  <text x="400" y="280" font-family="Arial" font-size="80" fill="rgba(168,85,247,0.4)" text-anchor="middle">ZB</text>
  <text x="400" y="350" font-family="Arial" font-size="20" fill="rgba(255,255,255,0.2)" text-anchor="middle">Project ${i}</text>
</svg>
EOF
done

echo "Placeholder images created"
