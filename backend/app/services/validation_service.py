"""
Validation service for detecting potential issues in prescriptions.
Implements healthcare-aware validation rules.
"""
from typing import List, Dict


def validate_prescription(medicines: List[Dict[str, str]]) -> List[Dict[str, str]]:
    """
    Validate prescription data and generate alerts for potential issues.
    
    Args:
        medicines: List of medicine dictionaries with name, dosage, frequency, duration
        
    Returns:
        List of validation alert objects with type, message, and severity
    """
    alerts = []
    
    if not medicines:
        alerts.append({
            'type': 'empty_prescription',
            'message': 'No medicines found in prescription',
            'severity': 'high'
        })
        return alerts
    
    # Track medicine names for duplicate detection (case-insensitive)
    medicine_names = {}
    
    for medicine in medicines:
        name = medicine.get('name', '').strip()
        dosage = medicine.get('dosage', '').strip()
        frequency = medicine.get('frequency', '').strip()
        duration = medicine.get('duration', '').strip()
        
        # Missing field detection
        if not name:
            alerts.append({
                'type': 'missing_medicine_name',
                'message': 'Medicine name is missing',
                'severity': 'high'
            })
            continue
        
        if not dosage:
            alerts.append({
                'type': 'missing_dosage',
                'message': f'Dosage missing for {name}',
                'severity': 'medium'
            })
        
        if not frequency:
            alerts.append({
                'type': 'missing_frequency',
                'message': f'Frequency missing for {name}',
                'severity': 'medium'
            })
        
        if not duration:
            alerts.append({
                'type': 'missing_duration',
                'message': f'Duration missing for {name}',
                'severity': 'low'
            })
        
        # Duplicate medicine detection (case-insensitive)
        name_lower = name.lower()
        if name_lower in medicine_names:
            alerts.append({
                'type': 'duplicate_medicine',
                'message': f'Duplicate medicine detected: {name}',
                'severity': 'high'
            })
        else:
            medicine_names[name_lower] = True
        
        # High dosage detection
        if dosage:
            # Extract numeric value from dosage
            import re
            dosage_match = re.search(r'(\d+\.?\d*)', dosage)
            if dosage_match:
                dosage_value = float(dosage_match.group(1))
                
                # Common high dosage thresholds (simplified for demo)
                high_dosage_thresholds = {
                    'paracetamol': 1000,  # mg
                    'ibuprofen': 800,     # mg
                    'aspirin': 500,       # mg
                    'amoxicillin': 1000,  # mg
                }
                
                for drug, threshold in high_dosage_thresholds.items():
                    if drug in name_lower and dosage_value > threshold:
                        alerts.append({
                            'type': 'high_dosage',
                            'message': f'High dosage detected for {name}: {dosage}',
                            'severity': 'high'
                        })
                        break
                
                # Generic high dosage warning for any medicine > 2000mg
                if 'mg' in dosage.lower() and dosage_value > 2000:
                    alerts.append({
                        'type': 'high_dosage',
                        'message': f'Unusually high dosage for {name}: {dosage}',
                        'severity': 'medium'
                    })
    
    return alerts
