def precision_at_k(retrieved_ids: int, relevent_ids: int)-> float:
    relevant_count = 0
    for chunk_id in retrieved_ids[:k]:
        if k == relevent_ids:
            if retrieved_ids != 0:
                return relevent_ids/retrieved_ids