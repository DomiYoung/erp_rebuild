<template>
  <div class="skeleton-loader">
    <div v-if="showHeader" class="skeleton-header"></div>
    <div v-if="showForm" class="skeleton-form">
      <div class="skeleton-form-item" v-for="n in formItemCount" :key="n">
        <div class="skeleton-label"></div>
        <div class="skeleton-input"></div>
      </div>
    </div>
    <div v-if="showTable" class="skeleton-table">
      <div class="skeleton-table-header">
        <div class="skeleton-table-cell" v-for="n in tableHeaderCount" :key="n"></div>
      </div>
      <div class="skeleton-table-row" v-for="n in tableRowCount" :key="n">
        <div class="skeleton-table-cell" v-for="m in tableHeaderCount" :key="m"></div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SkeletonLoader',
  props: {
    showHeader: {
      type: Boolean,
      default: true
    },
    showForm: {
      type: Boolean,
      default: false
    },
    formItemCount: {
      type: Number,
      default: 6
    },
    showTable: {
      type: Boolean,
      default: true
    },
    tableHeaderCount: {
      type: Number,
      default: 5
    },
    tableRowCount: {
      type: Number,
      default: 5
    }
  }
}
</script>

<style scoped>
.skeleton-loader {
  padding: 20px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  animation: fadeIn 0.5s ease-in-out;
}
.skeleton-header,
.skeleton-label,
.skeleton-input,
.skeleton-table-cell {
  background: linear-gradient(90deg, #e0e0e0 25%, #f0f0f0 50%, #e0e0e0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
  border-radius: 4px;
}
.skeleton-header {
  height: 20px;
  margin-bottom: 20px;
}
.skeleton-form {
  margin-bottom: 20px;
}
.skeleton-form-item {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}
.skeleton-label {
  width: 150px;
  height: 20px;
  margin-right: 10px;
}
.skeleton-input {
  flex: 1;
  height: 20px;
}
.skeleton-table {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
}
.skeleton-table-header {
  display: flex;
  background: #f0f0f0;
  padding: 10px;
}
.skeleton-table-cell {
  flex: 1;
  height: 20px;
  margin-right: 10px;
}
.skeleton-table-row {
  display: flex;
  padding: 10px;
  border-top: 1px solid #e0e0e0;
}
.skeleton-table-row .skeleton-table-cell:last-child {
  margin-right: 0;
}

@keyframes loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>