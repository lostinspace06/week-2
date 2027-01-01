# Test Table

| # | Test case | Steps | Expected | Observed |
|---|-----------|-------|----------|----------|
| 1 | Load London weather | Select "London", click Fetch | "Loading..." appears briefly, then weather table shows City: London, Temperature: 15 C, Condition: Cloudy, Humidity: 72% | |
| 2 | Load New York weather | Select "New York", click Fetch | Weather table shows City: New York, Temperature: 22 C, Condition: Sunny, Humidity: 55% | |
| 3 | Malformed JSON fixture | Select "Malformed (test)", click Fetch | Error message "Invalid JSON in response" appears with a Retry button | |
| 4 | Missing file (404) | Open browser console, fetch /weather?city=missing directly | Server returns HTTP 404 with JSON body {"error": "not found"} | |
| 5 | Blank task input | Leave task input empty, click Add | Inline message "Task name cannot be blank." appears; no task is added | |
| 6 | Add valid task | Type "Buy milk", click Add | Task "Buy milk" appears in the list with status "open" and Toggle/Delete buttons | |
| 7 | Add duplicate task name | Type "Buy milk" again, click Add | Second "Buy milk" task is added; both are visible with different IDs | |
| 8 | Toggle task status | Click "Complete" on a task | Task status changes to "completed" and name gets strikethrough; button changes to "Reopen" | |
| 9 | Delete task | Click "Delete" on a task | Task is removed from the list; remaining tasks are unchanged | |
| 10 | Filter: Open only | Click "Open" filter button | Only tasks with status "open" are shown | |
| 11 | Filter: Completed only | Click "Completed" filter button | Only tasks with status "completed" are shown | |
| 12 | Filter: All | Click "All" filter button | All tasks are shown regardless of status | |
| 13 | Invalid localStorage JSON | Open browser DevTools, set localStorage key `wta_tasks` to `{bad json`, reload page | App loads with empty task list; no crash or error | |
| 14 | Retry after error | Trigger an error (malformed JSON), then click Retry | The same city is re-fetched; "Loading..." appears and the same error is shown again | |
