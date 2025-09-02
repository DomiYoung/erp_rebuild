<template>
  <div id="launchArea" class="launchArea">
    <el-dialog :visible.sync="visible" :append-to-body="true" :close-on-click-modal="false" title="被拦截日志" width="800px">
      <el-table :data="tableData" :row-style="rowStyle" style="width: 100%" header-cell-class-name="headerstyle" max-height="320" border fit stripe highlight-current-row>
        <el-table-column label="序号" prop="no" align="center" />
        <el-table-column label="操作员" prop="user_name" align="center" />
        <el-table-column label="操作" prop="blacklist_reason" align="left" width="400px" />
        <el-table-column label="操作时间" prop="create_time" align="center" width="180px">
          <template slot-scope="scope">
            <span v-if="scope.row.create_time !== '0001-01-01T00:00:00'">{{ parseTime(scope.row.create_time, '{y}-{m}-{d} {h}:{i}:{s}') }}</span>
          </template>
        </el-table-column>
      </el-table>
      <el-footer>
        <el-pagination
          :current-page="form.page_no"
          :page-sizes="[50, 100, 150, 200]"
          :page-size="form.page_size"
          :total="total"
          class="pagination"
          layout="total,prev, pager, next, sizes"
          @current-change="handleCurrentChange"
          @size-change="handleSizeChange"
        />
      </el-footer>
    </el-dialog>
  </div>
</template>

<script>
import {
  see_log // 查看日志
} from '@/api/blackList/BlacklistManagement'
import { parseTime } from '@/utils/index'
export default {
  name: 'InterceptLog',
  components: {
    // 组件的引用
  },
  props: {
    // 父辈向子辈传参
    row: {
      type: Object,
      default: Object
    }
  },
  data() {
    return {
      visible: false,
      rowStyle: { height: '40px' },
      tableData: [{ name: '你好' }],
      total: 0,
      form: {
        page_size: 50,
        page_no: 1,
        fx_blacklist_id: null
      }
    }
  },
  computed: {
    // 计算属性
  },
  watch: {
    // 监测变化
  },
  created() {
    // 实例被创建之后时干些事情
  },
  mounted() {
    // 页面进入时加载内容时干些事情
    this.visible = true
    this.form.fx_blacklist_id = this.row.id
    this.init()
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  methods: {
    parseTime,
    init() {
      if (this.row.see_flag === 0) {
        // 在黑名单详情中需要传入店铺名称
        this.form.bl_shop_name = this.row.bl_shop_name
        this.form.fx_black_detail_id = this.row.fx_black_detail_id
      }
      see_log(this.form).then(res => {
        if (res.data.res_status_code === '0') {
          this.tableData = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 方法
    handleCurrentChange(val) {
      this.form.page_no = val
      this.init()
    },
    // 分页组件事件
    handleSizeChange(val) {
      this.form.page_no = 1
      this.form.page_size = val
      this.init()
    }
  }
}
</script>
<style scoped lang='scss'>
</style>
