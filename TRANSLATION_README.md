# Calendar Events Translation Script

This script translates all calendar events from English to Arabic using OpenAI's cheapest model (gpt-3.5-turbo).

## Setup Instructions

### 1. Install Python Dependencies
```bash
pip install -r requirements.txt
```

### 2. Set OpenAI API Key
You need an OpenAI API key. Get one from: https://platform.openai.com/api-keys

#### Option A: Environment Variable (Recommended)
```bash
export OPENAI_API_KEY="your-api-key-here"
```

#### Option B: Edit the script directly
Uncomment and set the API key in `translate_events.py`:
```python
openai.api_key = "your-openai-api-key-here"
```

### 3. Run the Translation Script
```bash
python translate_events.py
```

## How It Works

1. **Loads** the calendar.json file
2. **Extracts** unique events (removes duplicates, weekdays, numbers)
3. **Translates** all events in one batch request to OpenAI
4. **Updates** the calendar data with Arabic translations
5. **Saves** the result as `calendar_with_arabic.json`

## Output

The script creates a new JSON file with an additional `event-ar` field:

```json
{
  "day": 14,
  "month": "سبتمبر",
  "year": 2025,
  "event": "Classes commence",
  "event-ar": "بداية الفصول الدراسية"
}
```

## Cost Estimation

Using gpt-3.5-turbo (cheapest model):
- Input tokens: ~500-1000 tokens
- Output tokens: ~500-1000 tokens
- **Total cost: ~$0.001-0.002** (less than 1 cent)

## Usage in React App

After running the script, update your React component to use the appropriate field:

```typescript
// In your event display logic
const eventText = language === 'ar' ? event['event-ar'] : event.event;
```

## Features

- ✅ Uses cheapest OpenAI model (gpt-3.5-turbo)
- ✅ Processes all events in single batch request
- ✅ Preserves original data structure
- ✅ Cleans and deduplicates events
- ✅ Handles errors gracefully
- ✅ Shows progress and sample translations

## Troubleshooting

### API Key Issues
```
Error: OPENAI_API_KEY environment variable not set
```
**Solution**: Set your API key as shown in setup instructions

### File Not Found
```
Error: File src/calendar.json not found
```
**Solution**: Make sure the calendar.json file exists in the src/ directory

### Translation Issues
If some events aren't translated:
- Check your OpenAI API quota
- Verify the API key has sufficient credits
- The script will use original text as fallback

## Sample Output

```
Starting calendar translation process...
Input file: src/calendar.json
Output file: src/calendar_with_arabic.json

1. Loading calendar data...
Loaded 2192 calendar entries

2. Extracting unique events...
Found 45 unique events to translate

Sample events to translate:
  1. Classes commence
  2. Withdraw with refund ends
  3. Public holiday Weekend
  4. Mid-semester break
  5. Final exams begin

3. Translating events using OpenAI...
Translating 45 events using OpenAI API...
Successfully translated 45 events

4. Updating calendar with translations...

5. Saving updated calendar...
Updated calendar saved to: src/calendar_with_arabic.json

Sample translations:
  EN: Classes commence
  AR: بداية الفصول الدراسية

  EN: Withdraw with refund ends
  AR: انتهاء فترة السحب مع استرداد الرسوم

Translation process completed successfully!
```
