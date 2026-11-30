def precision_at_k(retrieved_ids: int, relevent_ids: list, k)-> float:
    relevant_count = 0
    for chunk_id in retrieved_ids[:k]:
        if chunk_id in relevent_ids:
            relevant_count += 1
    return relevant_count/k