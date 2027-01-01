# Test Table

| # | Test case | Steps | Expected | Observed |
|---|-----------|-------|----------|----------|
| 1 | Load London weather | Select "London", click Fetch | "Loading..." appears briefly, then weather table shows City: London, Temperature: 15 C, Condition: Cloudy, Humidity: 72% | Worked as expected. Weather table displayed correctly. |
| 2 | Load New York weather | Select "New York", click Fetch | Weather table shows City: New York, Temperature: 22 C, Condition: Sunny, Humidity: 55% | Worked as expected. Weather table displayed correctly. |
| 3 | Malformed JSON fixture | Select "Malformed (test)", click Fetch | Error message "Invalid JSON in response" appears with a Retry button | Worked as expected. Error message and Retry button appeared. |
| 4 | Missing file (404) | Open browser console, fetch /weather?city=missing directly | Server returns HTTP 404 with JSON body {"error": "not found"} | Worked as expected. Server returned 404. |
| 5 | Blank task input | Leave task input empty, click Add | Inline message "Task name cannot be blank." appears; no task is added | Worked as expected. Inline validation message appeared, no task added. |
| 6 | Add valid task | Type "Buy milk", click Add | Task "Buy milk" appears in the list with status "open" and Toggle/Delete buttons | Worked as expected. Task appeared with correct status and buttons. |
| 7 | Add duplicate task name | Type "Buy milk" again, click Add | Second "Buy milk" task is added; both are visible with different IDs | Worked as expected. Both tasks visible with the same name but different IDs. |
| 8 | Toggle task status | Click "Complete" on a task | Task status changes to "completed" and name gets strikethrough; button changes to "Reopen" | Worked as expected. Status updated and button label changed to "Reopen". |
| 9 | Delete task | Click "Delete" on a task | Task is removed from the list; remaining tasks are unchanged | Worked as expected. Task removed, others unaffected. |
| 10 | Filter: Open only | Click "Open" filter button | Only tasks with status "open" are shown | Worked as expected. Only open tasks displayed. |
| 11 | Filter: Completed only | Click "Completed" filter button | Only tasks with status "completed" are shown | Worked as expected. Only completed tasks displayed. |
| 12 | Filter: All | Click "All" filter button | All tasks are shown regardless of status | Worked as expected. All tasks displayed. |
| 13 | Invalid localStorage JSON | Open browser DevTools, set localStorage key `wta_tasks` to `{bad json`, reload page | App loads with empty task list; no crash or error | Worked as expected. App loaded with empty list, no crash. |
| 14 | Retry after error | Trigger an error (malformed JSON), then click Retry | The same city is re-fetched; "Loading..." appears and the same error is shown again | Worked as expected. Retry re-fetched the same city and showed the error again. |
