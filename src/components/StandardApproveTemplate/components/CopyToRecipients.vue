<template>
  <div class="copy-to-recipients">
    <el-popover
      placement="right-start"
      width="350"
      trigger="hover"
      popper-class="copy-to-recipients-popover"
    >
      <div class="recipients-list">
        <el-table
          :data="paginatedRecipients"
          style="width: 100%"
          height="130"
          size="mini"
          :show-header="true"
        >
          <el-table-column
            prop="user_name"
            label="人员"
            width="100"
          />
          <el-table-column
            prop="status"
            label="状态"
            width="80"
          >
            <template slot-scope="scope">
              <span :class="scope.row.is_read ? 'read-status' : 'unread-status'">
                {{ scope.row.is_read ? '已读' : '未读' }}
              </span>
            </template>
          </el-table-column>
          <el-table-column
            prop="read_time"
            label="已读时间"
          >
            <template slot-scope="scope">
              {{ scope.row.read_time ? formatReadTime(scope.row.read_time) : '-' }}
            </template>
          </el-table-column>
        </el-table>
        <div class="pagination-container">
          <el-pagination
            :current-page.sync="currentPage"
            :page-size="pageSize"
            layout="prev, pager, next"
            :total="recipients.length"
            @current-change="handleCurrentChange"
          />
        </div>
      </div>
      <span v-if="nodeType === 3" slot="reference" class="recipients-text">
        {{ displayText }}
        <span class="read-status">{{ readStatusText }}</span>
      </span>
    </el-popover>
  </div>
</template>

<script>
export default {
  name: 'CopyToRecipients',
  props: {
    recipients: {
      type: Array,
      required: true,
      default: () => []
    },
    nodeType: {
      type: Number,
      required: true,
      default: 0
    }
  },
  data() {
    return {
      currentPage: 1,
      pageSize: 3
    }
  },
  computed: {
    // Sort recipients: unread first, then by read_time desc
    sortedRecipients() {
      return [...this.recipients].sort((a, b) => {
        if (a.is_read !== b.is_read) {
          return a.is_read - b.is_read
        }
        return new Date(b.read_time || 0) - new Date(a.read_time || 0)
      })
    },
    // Get paginated data
    paginatedRecipients() {
      const start = (this.currentPage - 1) * this.pageSize
      const end = start + this.pageSize
      return this.sortedRecipients.slice(start, end)
    },
    // Display text logic based on number of recipients
    displayText() {
      const names = this.recipients.map(r => r.user_name)
      if (names.length < 3) {
        return names.join('、')
      }
      return `${names[0]}、${names[1]}等${names.length}人`
    },
    // Read status text logic
    readStatusText() {
      const totalCount = this.recipients.length
      const readCount = this.recipients.filter(r => r.is_read).length

      if (totalCount === 1) {
        return this.recipients[0].is_read ? '已读' : '未读'
      }

      if (readCount === 0) return '全部未读'
      if (readCount === totalCount) return '全部已读'
      return `${readCount}人已读`
    }
  },
  methods: {
    handleCurrentChange(val) {
      this.currentPage = val
    },
    formatReadTime(time) {
      if (!time) return '-'
      return time.replace('T', ' ')
    }
  }
}
</script>

<style lang="scss" scoped>
.copy-to-recipients {
  display: inline-block;

  .recipients-text {
    cursor: pointer;
    color: #606266;
  }

  .read-status-text {
    margin-left: 8px;
    font-size: 12px;
    color: #909399;
  }

  .read-status {
    color: #409EFF;
  }

  .unread-status {
    color: #F56C6C;
  }
}

.recipients-list {
  max-height: 350px;
  overflow-y: auto;
}

::v-deep .copy-to-recipients-popover {
  padding: 8px;

  .el-table {
    font-size: 12px;
  }
}
</style>
