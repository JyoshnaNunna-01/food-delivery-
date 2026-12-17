def crc_division(data, generator):
    # Convert data and generator into integer bits
    data_bits = [int(bit) for bit in data]
    gen_bits = [int(bit) for bit in generator]

    # Perform XOR division
    for i in range(len(data_bits) - len(gen_bits) + 1):
        if data_bits[i] == 1:
            for j in range(len(gen_bits)):
                data_bits[i + j] ^= gen_bits[j]

    # Get remainder
    remainder_size = len(gen_bits) - 1
    remainder = data_bits[-remainder_size:]

    return ''.join(map(str, remainder))


# CRC-4 Generator
generator = "10011"

# ---------------- SENDER ----------------

data = input("Enter data bits: ")

# Check input
if not all(bit in "01" for bit in data):
    print("Invalid input! Enter only 0 and 1.")
    exit()

# Add 4 zeros for CRC calculation
data_with_zeros = data + "0000"

# Calculate CRC
crc = crc_division(data_with_zeros, generator)

print("CRC Remainder:", crc)

# Create transmitted codeword
transmitted_codeword = data + crc

print("Transmitted Codeword:", transmitted_codeword)


# ---------------- RECEIVER ----------------

received_codeword = input("\nEnter received codeword: ")

# Check input
if not all(bit in "01" for bit in received_codeword):
    print("Invalid input! Enter only 0 and 1.")
    exit()

# Calculate remainder
received_remainder = crc_division(received_codeword, generator)

print("Received Remainder:", received_remainder)

# Check for error
if "1" in received_remainder:
    print("Error detected in received data! (Rejected)")
else:
    print("No Error detected. Data is valid! (Accepted)")