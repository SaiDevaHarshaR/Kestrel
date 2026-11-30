def precision_at_k(retrieved_ids: list, relevant_ids: set, k: int) -> float:
    if k <= 0:
        raise ValueError("k must be greater than zero")
    
    relevant_count = 0
    for chunk_id in retrieved_ids[:k]:
        if chunk_id in relevant_ids:
            relevant_count += 1

    return relevant_count / k

def recall_at_k(retrieved_ids: list, relevant_ids: set, k: int) -> float:
    if len(relevant_ids) <= 0:
        raise ValueError("Relevent ID's can't be zero or less than zero!")
    relevant_count = 0
    for chunk_id in retrieved_ids[:k]:
        if chunk_id in relevant_ids:
            relevant_count += 1

    return relevant_count / len(relevant_ids)

def reciprocal_rank(retrieved_ids: list, relevant_ids: set) -> float:
    for rank, chunk_id in enumerate(retrieved_ids, start=1):
        if chunk_id in relevant_ids:
            return 1 / rank
        else:
            return 0.0

def mean_reciprocal_rank(queries: list) -> float:
    rr_total = 0

    for query in queries:
        rr = reciprocal_rank(
            query["retrieved_ids"],
            query["relevant_ids"]
        )
        rr_total += rr

    return rr_total / len(queries)