# grit_reports_fictional.csv

**All data here is fictional.** It's 500 made-up reports (June to November 2026), for the demo and dashboard only. Facility codes like `POL-CPT-03` are invented and stand for no real place. Districts and provinces are real South African names.

One row is one report. Columns are in the order the demo flow asks for them. A blank means the question wasn't asked or was skipped.

| Column | Flow step | Values |
|---|---|---|
| `report_id` | system | random, not sequential |
| `month` | system | `2026-11`. Month only, never the date |
| `channel` | system | `whatsapp`, `sms` |
| `language` | Language | `en`, `zu`, `xh`, `af`, `st`, `other` |
| `listen_mode` | Read or listen | `read`, `listen`. Blank on SMS |
| `place_type` | Type of place (required) | `police`, `clinic`, `court`, `shelter`, `social_worker`, `ngo`, `other` |
| `province`, `district` | Area (a town is turned into its district, the town itself isn't stored) | official names, e.g. `City of Johannesburg`. Province only if she wasn't sure of the district |
| `facility_code` | not asked yet | demo stand-in: the busiest facility of that type in the district |
| `treatment_1` | How they treated you | `refused`, `wait_or_come_back`, `blamed_or_disbelieved`, `money_or_favour`, `not_private`, `other` |
| `added_detail` | Add detail / Send as it is | `yes`, `no`. When `no`, every column up to `got_help` is blank |
| `when_bucket` | When | `today`, `week`, `month`, `longer`, `not_said` |
| `treatment_2` | Did they do anything else? | same codes as `treatment_1` |
| `ai_tags` | Own words (typed or voice), and the few words asked after "Something else" | separated by `;`: `drinking_blamed`, `foreign_national`, `no_documents`, `arv_denied`, `maternal_care_denied`, `forensic_window`, `passed_between`, `no_interpreter`, `disability_access`. **The words themselves are never stored** |
| `attachment_count` | Attachments | a number only, never the files. Blank on SMS |
| `got_help` | Did you get help in the end? | `yes_there`, `elsewhere`, `not_yet` |
| `next_step` | After Send | `places`, `zuzi`, `done` |
| `last_stage` | system | `done` = sent and picked a next step. `sent` = sent, no next step. Anything else (`place` … `help`) = the session went quiet after that question and timed out. Typing STOP saves nothing, so there are no rows for it |

## Planted patterns
- `POL-CPT-03` (City of Cape Town police): the most reports, mostly `refused`, many tagged `drinking_blamed`, rising every month.
- `CLN-JHB-01/02` (Johannesburg clinics): `refused`, tagged `foreign_national` / `no_documents` with `arv_denied` or `maternal_care_denied`.
- `CLN-DBN-02` (eThekwini clinic): `wait_or_come_back`, tagged `forensic_window`.
- Capricorn and Frances Baard have fewer than 5 reports each. The dashboard should hide them.

No row is saved when she answers "Not yet" to "Have you already gone somewhere for help?": the chat offers help first and the report can wait.
