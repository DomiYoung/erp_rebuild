<template>
  <div class="template-placeholder">
    <!-- Template component placeholder -->
    <slot></slot>
  </div>
</template>

<script>
export default {
  name: 'Template',
  props: {
    config: {
      type: Object,
      default: () => ({})
    }
  }
}
</script>
