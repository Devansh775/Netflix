# QR Code Generator

A comprehensive Python QR code generator with both GUI and command-line interfaces.

## Features

- **Modern GUI Interface**: Beautiful dark-themed interface using CustomTkinter
- **Command-line Interface**: Simple CLI for quick QR code generation
- **Customizable Options**: Size, error correction, colors, and more
- **Preview Functionality**: See QR codes before saving
- **Multiple Output Formats**: Save as PNG, JPEG, or other formats
- **Error Handling**: Robust error handling and user feedback

## Installation

### Prerequisites
- Python 3.7 or higher
- pip (Python package installer)

### Install Required Modules

1. **Install using requirements.txt:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Or install modules individually:**
   ```bash
   pip install qrcode[pil]
   pip install Pillow
   pip install customtkinter
   ```

## Usage

### GUI Version (Recommended)

Run the main application with a modern GUI:

```bash
python "All java/index.py"
```

**Features:**
- Enter any text or URL
- Customize QR code size (5-30)
- Choose error correction level (L, M, Q, H)
- Select foreground and background colors
- Preview QR codes before saving
- Save in multiple formats (PNG, JPEG)

### Command-line Version

For quick generation or automation:

```bash
python qr_generator_simple.py "https://example.com"
```

**Command-line Options:**
```bash
python qr_generator_simple.py "text" [options]

Options:
  -o, --output FILE           Output file path
  -s, --size SIZE            Box size (default: 10)
  -e, --error-correction     Error correction level (L, M, Q, H)
  -fg, --foreground-color    Foreground color
  -bg, --background-color    Background color
```

**Examples:**
```bash
# Basic usage
python qr_generator_simple.py "Hello World"

# With custom options
python qr_generator_simple.py "https://google.com" -o my_qr.png -s 15 -e H -fg blue -bg white

# Interactive mode (no arguments)
python qr_generator_simple.py
```

## Error Correction Levels

- **L (Low)**: 7% recovery capacity
- **M (Medium)**: 15% recovery capacity (default)
- **Q (Quartile)**: 25% recovery capacity
- **H (High)**: 30% recovery capacity

## Color Options

**Foreground Colors:** black, blue, red, green, purple, orange
**Background Colors:** white, lightblue, lightgreen, lightyellow, lightgray

## File Structure

```
├── All java/index.py          # Main GUI application
├── qr_generator_simple.py     # Command-line version
├── requirements.txt           # Required Python modules
└── README.md                 # This file
```

## Troubleshooting

### Common Issues

1. **ModuleNotFoundError**: Install required modules using `pip install -r requirements.txt`

2. **ImportError with customtkinter**: Make sure you have the latest version:
   ```bash
   pip install --upgrade customtkinter
   ```

3. **PIL/Pillow issues**: Install Pillow explicitly:
   ```bash
   pip install Pillow
   ```

### Windows-specific Notes

- If you get permission errors, run PowerShell as Administrator
- Make sure Python is added to your PATH environment variable

## Advanced Usage

### Programmatic Usage

You can also use the QR code generator in your own Python scripts:

```python
from qr_generator_simple import create_qr_code

# Create a QR code programmatically
create_qr_code(
    text="https://example.com",
    output_file="my_qr.png",
    size=15,
    error_correction='H',
    foreground_color='blue',
    background_color='white'
)
```

### Batch Processing

For generating multiple QR codes:

```python
import os
from qr_generator_simple import create_qr_code

urls = [
    "https://google.com",
    "https://github.com",
    "https://python.org"
]

for i, url in enumerate(urls):
    create_qr_code(
        text=url,
        output_file=f"qr_code_{i+1}.png"
    )
```

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to submit issues, feature requests, or pull requests to improve this QR code generator. "# Netflix" 
"# Netflix" 
