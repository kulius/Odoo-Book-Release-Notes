# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an Odoo 19 learning project implementing a Real Estate Management System. The codebase serves as an educational resource demonstrating progressive Odoo module development across tutorial chapters.

## Repository Structure

All Odoo modules are under `odoo19_addons/`:

- **odoo19_addons/custom_addons/**: Production-ready custom modules
  - `estate/`: Core real estate module (properties, types, tags, offers)
  - `estate_account/`: Accounting integration for estate (auto-install, inherits estate)
  - `sale_owl/`: OWL dashboard example with Chart.js integration
  - `library_management/`: Library management module
  - `muk_web_*`: Third-party MuK theme/UI modules
- **odoo19_addons/book_addons/**: Tutorial chapters (3.1 through 3.16), each containing progressive snapshots of the estate module at different development stages

## Key Odoo 19 Patterns Used

### Constraint Syntax (Odoo 19+)
```python
_unique_name = models.Constraint(
    'UNIQUE(name)',
    'A property tag name must be unique.'
)
```

### Command API for One2many/Many2many
```python
from odoo.fields import Command
invoice_line_ids = [
    Command.create({'name': 'Item', 'price_unit': 100.0}),
]
```

### Simplified View Conditions (Odoo 19+)
```xml
<field name="garden_area" invisible="not garden"/>
<field name="line_ids" readonly="state in ['done', 'cancel']"/>
```

## Module Architecture

### Estate Core Models
- `estate.property`: Main property model with state machine (new → offer_received → offer_accepted → sold/cancelled)
- `estate.property.type`: Property classification
- `estate.property.tag`: Many2many tags with color support
- `estate.property.offer`: Offers linked to properties with validity dates

### Estate-Account Integration
The `estate_account` module extends `estate.property` via `_inherit` to create invoices when properties are sold (6% commission + 100 admin fee).

### OWL Dashboard (sale_owl)
Demonstrates:
- OWL Component lifecycle (setup, onWillStart, onMounted)
- useState for reactive state
- ORM service for backend RPC calls
- Chart.js integration for data visualization

## File Organization Convention

Odoo modules follow this structure:
```
module_name/
├── __init__.py
├── __manifest__.py
├── models/           # Python model definitions
├── views/            # XML view definitions
├── security/         # Access rights (ir.model.access.csv) and groups
├── report/           # QWeb report templates
└── static/src/       # JS/CSS/OWL components
```
