def precision_at_k(retrieved_ids: int, relevent_ids: int)-> float:
    relevant_count = 0
    for k in retrieved_ids and l in relevent_ids:
        if k == l:
            if retrieved_ids != 0:
                return relevent_ids/retrieved_ids