"""Course recommendation engine based on TN 12th group and career interest."""


def _split_csv(value: str):
    return [item.strip().lower() for item in (value or "").split(",") if item.strip()]


def score_course(course: dict, twelfth_group: str, career_interest: str):
    """Return (score_int, reason_str) in range 0..100 or None if ineligible."""
    group_norm = (twelfth_group or "").strip().lower()
    interest_norm = (career_interest or "").strip().lower()

    eligible_groups = _split_csv(course.get("eligible_groups", ""))
    course_interests = _split_csv(course.get("interests", ""))

    # Strict eligibility check on 12th group (allow substring match for flexibility)
    group_matched = any(
        group_norm == eg or group_norm in eg or eg in group_norm
        for eg in eligible_groups
    )
    if not group_matched:
        return None

    score = 50  # Base score for meeting TN 12th group eligibility
    reasons = [f"Eligible for {twelfth_group}"]

    # Exact primary interest match gets highest boost; secondary gets solid boost
    interest_index = next(
        (i for i, ci in enumerate(course_interests) if interest_norm == ci),
        None,
    )
    if interest_index == 0:
        score += 42
        reasons.append(f"Primary match for {career_interest}")
    elif interest_index == 1:
        score += 34
        reasons.append(f"Strong match for {career_interest}")
    elif interest_index is not None:
        score += 27
        reasons.append(f"Matches {career_interest}")
    else:
        # Keyword overlap against course name, category, description, career opportunities
        tokens = [t for t in interest_norm.replace("&", " ").split() if len(t) > 2]
        haystack = " ".join(
            [
                course.get("name", ""),
                course.get("category", ""),
                course.get("interests", ""),
                course.get("career_opportunities", ""),
                course.get("description", ""),
            ]
        ).lower()
        hits = sum(1 for t in tokens if t in haystack)
        if hits > 0:
            bonus = min(24, hits * 10)
            score += bonus
            reasons.append(f"Related to {career_interest}")
        else:
            score += 6
            reasons.append("Broad pathway option for your group")

    # Small bonus if student's exact group is the first listed target group
    if eligible_groups and group_norm == eligible_groups[0]:
        score += 5

    # Small bonus for high-demand / multidisciplinary clarity
    if len(course.get("top_tn_colleges") or "") > 40:
        score += 2

    final_score = max(40, min(99, score))
    return final_score, " • ".join(reasons)


def recommend_courses(courses: list, twelfth_group: str, career_interest: str, limit: int = 8):
    results = []
    for course in courses:
        scored = score_course(course, twelfth_group, career_interest)
        if scored is None:
            continue
        match_score, reason = scored
        item = dict(course)
        item["match_score"] = match_score
        item["reason"] = reason
        results.append(item)

    results.sort(key=lambda c: (-c["match_score"], c["name"]))
    return results[:limit]
