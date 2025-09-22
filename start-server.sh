#!/bin/bash
echo "Starting GradFinance App Server..."
echo ""
echo "Your app will be available at:"
echo "http://localhost:8000/grad-finance-enhanced.html"
echo ""
echo "To share with others on your network:"
echo "1. Find your IP address (ifconfig or ip addr)"
echo "2. Share: http://YOUR_IP:8000/grad-finance-enhanced.html"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""
python3 -m http.server 8000
