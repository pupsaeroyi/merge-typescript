# Merge TypeScript Project

## Description

This project implements a function that merges three collections of numbers into a single sorted array in ascending order.

## Problem Statement

Given:

- `collection_1` - sorted in ascending order (min → max)
- `collection_2` - sorted in ascending order (min → max)
- `collection_3` - sorted in descending order (max → min)

Return a single array containing all elements from the three collections, sorted in ascending order.

## Assumptions

1. All inputs are arrays of numbers.
2. `collection_1` and `collection_2` are already sorted in ascending order.
3. `collection_3` is already sorted in descending order.
4. Duplicate values are allowed.
5. Empty arrays are valid inputs.


## Algorithm Overview

The function uses a three-pointer merge technique:

- Pointer `i` for `collection_1`
- Pointer `j` for `collection_2`
- Pointer `k` for `collection_3` (starting from the end)

Since `collection_3` is sorted in descending order, it is iterated from right to left so it behaves like an ascending collection during merging.

### Time Complexity

O(n) — where n is the total number of elements across all collections.

### Space Complexity

O(n) — for the resulting merged array.

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/pupsaeroyi/merge-typescript.git
cd merge-typescript
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Build the Project

```bash
npm run build
```

### 4. Run Unit Tests

```bash
npm test
```

## Test Coverage

The unit tests verify the following scenarios:

- Standard merge of three sorted arrays
- Handling of empty input arrays
- Support for negative numbers
- Arrays with different lengths
- Duplicate values across collections
- Cases where one collection is empty