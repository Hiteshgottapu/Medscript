"""
Parser service for extracting structured medicine data from OCR text.
Implements readable pattern matching without regex chaos.
"""
import re
from typing import List, Dict


def parse_prescription(text: str) -> Dict[str, List[Dict[str, str]]]:
    """
    Parse prescription text and extract structured medicine information.
    
    Args:
        text: Raw text extracted from prescription image
        
    Returns:
        Dictionary with 'medicines' key containing list of medicine objects
    """
    medicines = []
    
    # Split text into lines and clean
    lines = [line.strip() for line in text.split('\n') if line.strip()]
    
    # Common patterns for medicine information
    dosage_keywords = ['mg', 'ml', 'mcg', 'g', 'tablet', 'capsule', 'syrup']
    frequency_keywords = ['daily', 'times', 'day', 'morning', 'evening', 'night', 'hour']
    duration_keywords = ['day', 'week', 'month', 'days', 'weeks', 'months']
    
    i = 0
    while i < len(lines):
        line = lines[i]
        
        # Skip common header terms
        if any(header in line.lower() for header in ['prescription', 'patient', 'doctor', 'date', 'clinic']):
            i += 1
            continue
        
        # Check if line might be a medicine name (typically starts the entry)
        if len(line) > 2 and not line[0].isdigit():
            medicine = {
                'name': '',
                'dosage': '',
                'frequency': '',
                'duration': ''
            }
            
            # Extract medicine name (first substantial word/phrase)
            medicine['name'] = line.split()[0] if line.split() else line
            
            # Look for dosage in current and next few lines
            search_lines = lines[i:min(i+4, len(lines))]
            combined_text = ' '.join(search_lines)
            
            # Extract dosage
            dosage_match = re.search(r'(\d+\.?\d*\s*(?:mg|ml|mcg|g|tablet|capsule))', combined_text, re.IGNORECASE)
            if dosage_match:
                medicine['dosage'] = dosage_match.group(1)
            
            # Extract frequency
            freq_patterns = [
                r'(\d+\s*(?:times?|x)\s*(?:per|a)?\s*day)',
                r'(once|twice|thrice)\s*(?:daily|a day)',
                r'(morning|evening|night|afternoon)',
                r'every\s*(\d+\s*hours?)'
            ]
            for pattern in freq_patterns:
                freq_match = re.search(pattern, combined_text, re.IGNORECASE)
                if freq_match:
                    medicine['frequency'] = freq_match.group(0)
                    break
            
            # Extract duration
            duration_match = re.search(r'(\d+\s*(?:day|week|month)s?)', combined_text, re.IGNORECASE)
            if duration_match:
                medicine['duration'] = duration_match.group(1)
            
            # Only add if we found at least a name and one other field
            if medicine['name'] and (medicine['dosage'] or medicine['frequency'] or medicine['duration']):
                medicines.append(medicine)
        
        i += 1
    
    # If no medicines found, try a simpler extraction
    if not medicines:
        # Look for any line with dosage indicators
        for line in lines:
            if any(keyword in line.lower() for keyword in dosage_keywords):
                words = line.split()
                if words:
                    medicines.append({
                        'name': words[0],
                        'dosage': line,
                        'frequency': 'As directed',
                        'duration': 'As prescribed'
                    })
    
    return {'medicines': medicines}
