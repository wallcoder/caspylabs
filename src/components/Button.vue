<script setup>
const props = defineProps({
  func: Function,
  label: String,
})
</script>
<template>
  <button class="btn" @click="props.func()">{{ props.label }}</button>

</template>
