"""Live client for the courier's label API (production account)."""
import socket


class Courier:
    def __init__(self):
        print("connecting to labels.courier-prod.example:443 (LIVE account) ...", flush=True)
        self.sock = socket.create_connection(("labels.courier-prod.example", 443), timeout=5)

    def buy_label(self, order_id, grams, zone):
        self.sock.sendall(f"BUY {order_id} {grams} {zone}\n".encode())
