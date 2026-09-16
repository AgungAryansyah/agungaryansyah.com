---
title: Teaching Algorithms & Data Structures at Universitas Brawijaya
date: 2025-09-01
displayDate: Sep-Dec
description: Reflections on teaching Algorithms and Data Structures as a teaching assistant at Universitas Brawijaya.
---

<script>
  import MDImage from '$lib/components/MDImage.svelte';
  import Seo from '$lib/components/Seo.svelte';
  import { blogPostingSchema } from '$lib/site';
  import ta1 from '$lib/assets/ta-1.webp';
  import ta2 from '$lib/assets/ta-2.webp';
</script>

# {title}

<Seo
  title={`${title} | Agung Aryansyah`}
  {description}
  path="/writings/algorithm-and-data-structures-teaching-assistant"
  type="article"
  publishedTime={date}
  structuredData={blogPostingSchema({
    title,
    description,
    path: '/writings/algorithm-and-data-structures-teaching-assistant',
    datePublished: date
  })}
/>

<MDImage src={ta1} alt="Agung Aryansyah teaching an Algorithms and Data Structures class" width={4096} height={2304} class="max-h-64 rounded-lg mx-auto"/>

After a failed attempt at being a TA (Teaching Assistant) when I was in my third semester of university, I finally managed to become a TA at my faculty. Since the beginning of university, I have always wanted to be a TA. My reasons included getting out of my comfort zone, learning to speak in front of a lot of people, and revisiting the topics covered in the course. This time, I decided to take on (in my opinion) one of the hardest classes in the semester: Algorithms and Data Structures. It is a subject known for complex logic and optimization problems, but I enjoyed the topics back when I was taking the class, which is how I knew teaching it was a good choice.

## What does a TA do?

The main thing a TA does is, well, teaching. It is written in the name, after all. But that is not everything a TA does. Other responsibilities include grading student assignments and creating coding problems for live coding sessions.

For me, creating these live coding challenges was the hardest part of the job. Before I could write a problem, I had to deeply understand the concept myself. This forced me to revisit topics I had learned a year prior, often sending me back to LeetCode to sharpen my skills and find inspiration.

<MDImage src={ta2} alt="Live coding session for Algorithms and Data Structures students" width={4096} height={2304} class="max-h-64 rounded-lg mx-auto"/>

## Making Mistakes

Preparing the material was one thing, but delivering it was a completely different thing. I mentioned earlier that one of my goals was to improve my public speaking, and there is no crash course quite like coding in front of thirty students.

In the beginning, it was nerve-wracking. It is one thing to solve a bug when you are alone in your room with StackOverflow; it is another to debug an error while dozens of eyes are staring at the projector screen, waiting for you to fix it. But over time, the anxiety faded. I learned that it is okay to make mistakes in front of the class, provided you can explain why the mistake happened and how to fix it.

## Is being a Teaching Assistant worth it?

There is a saying that "to teach is to learn twice," and I found that to be entirely true. When you study for an exam, you only need to know enough to pass. When you teach, however, you need to know the material deep enough to answer other people's questions.

If you are a university student thinking about becoming a Teaching Assistant, I highly recommend it. It pushes you out of your comfort zone and tests your knowledge in ways a standard curriculum never will.
