import re

def coordinate_to_decimal(value: str):
    try:
        return str(float(value))
    except:
        pass

    pattern = r'(\d+)[°](\d+)\'([\d.]+)"'

    match = re.match(pattern, value)

    if not match:
        return value

    degrees = float(match.group(1))
    minutes = float(match.group(2))
    seconds = float(match.group(3))

    decimal = degrees + (minutes / 60) + (seconds / 3600)

    return str(decimal)