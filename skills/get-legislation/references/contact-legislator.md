# Look up a legislator's contact record

If the name or state is missing, call show_status with kind clarification and ask for the missing information. If the user provides or offers an address, use the same clarification card to explain that address lookup is unavailable and ask for the legislator's name and state. Do not collect the address. Resolve the person using search_people and the [identity procedure](legislator-disambiguator.md). Do not infer jurisdiction from a search name or party.

Use get_person and show_official with the verified id. Send view "contact" only if the live schema advertises view. State chamber and district only when returned seat data records them. Copy contact values as recorded; do not infer that an email or website is current, official, or personal from its appearance. Say which details are not recorded. Do not invent contact information or search other websites to fill gaps.

Show the official card without asking. Use show_status for requested missing-data limitations the official card cannot display. Never send a message, claim to have contacted an official, or characterize their politics. For voting research use [recorded votes](voting-record.md) with the same verified identity.
