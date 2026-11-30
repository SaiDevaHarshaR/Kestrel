def precision_at_k(retrieved_ids: int, relevent_ids: int):
    if retrieved_ids != 0:
        return relevent_ids/retrieved_ids