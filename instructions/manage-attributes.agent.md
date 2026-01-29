- Each budget item has collapsible "Attributes" section below main fields.
- Click "+ Add Attribute" button to create new attribute for specific item.
- Each attribute has two fields: name (label) and value (content).
- Attribute name describes what aspect is being tracked (e.g., "Department", "Priority").
- Attribute value contains the actual data (e.g., "Marketing", "High").
- Remove attribute by clicking "×" button next to it.
- Attributes are stored in `attributes` array within each item object.
- If no attributes exist, displays "No attributes yet" placeholder.
- Attribute changes update in-memory object, require "Save Calculation" to persist.
- Common attribute use cases:
  + Department/Category classification.
  + Priority levels (High/Medium/Low).
  + Status tracking (Approved/Pending/In Review).
  + Owner/Responsible person.
  + Notes or additional context.
  + Due dates or timeline information.
- Attributes provide flexible metadata without changing data structure.
- Each item can have different attributes based on needs.
- Attributes are fully searchable and filterable in future enhancements.
