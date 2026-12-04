---
title: "Open-source log: October 2026"
description: "October changes to peer checks, KZG verification and RPC compression in Lighthouse, and to attestation packing and fallback execution clients in Grandine."
pubDatetime: 2026-11-02T04:57:28+09:00
category: open-source
format: monthly
draft: false
lang: en
tags: [monthly, ethereum, lighthouse, grandine]
---

In October, I continued working on Lighthouse and Grandine.

## Lighthouse

### [Reject peers with conflicting finalized roots at the same epoch #10288](https://github.com/sigp/lighthouse/pull/10288)

- Fixed a case where a peer reporting the same finalized epoch with a conflicting root could reach the sync path.
- Used the checkpoints already in `Status` to avoid another database lookup. The existing exceptions for admitting peers still apply.

### [Reuse locally KZG-verified Fulu columns in RPC batches #10363](https://github.com/sigp/lighthouse/pull/10363)

- Worked on avoiding repeated KZG verification when the same column arrives through gossip and RPC.
- Reuse requires **full local verification and an exact content match**. Being in the cache alone is not enough.
- I saw a speedup in local measurements. I haven’t measured how often a running node can reuse a column or how much that helps the node overall.

### [Avoid a temporary buffer in RPC response compression #10410](https://github.com/sigp/lighthouse/pull/10410)

- Changed RPC response compression to write directly into the destination buffer, removing an intermediate allocation and copy.
- Compared the full encoded output from both implementations to check that they matched.

## Grandine

### [Implement aggregate-level greedy attestation packing for Gloas #1003](https://github.com/grandinetech/grandine/pull/1003)

- Picked up the Gloas attestation packer work again after putting it off for a while.
- Implemented a **greedy baseline** that selects final on-chain aggregates within the block limit.

Now I want to see how much I can improve on that baseline. Earlier studies treat attestation packing as an **NP-hard optimization problem** and measure how close greedy solutions come to the optimum. [Lighthouse’s study](https://sigmaprime.io/blog/optimising-attestation-packing/) is one reference I want to explore.

I’ll start by working out how Gloas changes the problem and its constraints. Then I can see which earlier approaches might still apply. Which inputs does the greedy packer handle well? Where it falls short, I want to measure **how much I can improve packing quality and how much extra computation that takes**.

It’ll take some work, but I’m looking forward to digging into the algorithms. I’ll read the papers alongside existing implementations and see which ideas help in a real client.

### [Keep fallback execution clients updated #1024](https://github.com/grandinetech/grandine/pull/1024)

- Kept fallback execution clients updated even when the preferred endpoint succeeds. The aim is to keep them ready to take over if the preferred client fails.
- Ran two Geth instances to check synchronization and recovery.
