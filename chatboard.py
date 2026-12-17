messages = []
print("Chatboard: use 'post text', 'view', or 'quit'.")
while True:
    command = input("> ")
    if command == "quit":
        break
    if command == "view":
        print("\n".join(messages) or "No messages yet.")
    elif command.startswith("post "):
        messages.append(command[5:])
        
