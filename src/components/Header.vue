<script setup>
  import Box from './Box.vue';
  import Button from './Button.vue';
</script>
<template>
  <section class="page-p py-[1%] flex justify-between">
    <div class="flex gap-3 items-center">
      <Box />
      <span>06:40 PM</span>
    </div>

    <div class="flex gap-3 items-center">
      <Box />
      <Button label="LET'S TALK"  />
    </div>
  </section>
</template>
