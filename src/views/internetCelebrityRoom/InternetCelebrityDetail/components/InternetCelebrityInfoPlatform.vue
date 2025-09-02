<template>
  <div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      class="tableStyle2"
      height="60vh"
      style="width: 100%;"
      border
      fit
      highlight-current-row
      stripe
      header-cell-class-name="headerstyle2">
      <el-table-column label="平台昵称" prop="nick_name" align="left" min-width="150">
        <template slot-scope="scope">
          <span class="cp back_url_color" @click="handleView(scope.row)">{{ scope.row.nick_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="平台" prop="platform_name" align="left" min-width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.platform_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="平台id" prop="code" align="left" min-width="120">
        <template slot-scope="scope">
          <span>{{ scope.row.code }}</span>
        </template>
      </el-table-column>
      <el-table-column label="粉丝数" prop="fans_num" align="left" min-width="100">
        <template slot-scope="scope">
          <span v-if="scope.row.fans_num<10000">{{ scope.row.fans_num }}</span>
          <span v-else>{{ amountFormat(scope.row.fans_num/10000) }}w</span>
        </template>
      </el-table-column>
      <el-table-column label="可投粉丝数" prop="actual_fans_num" align="left" min-width="120">
        <template slot-scope="scope">
          <span v-if="scope.row.actual_fans_num<10000">{{ scope.row.actual_fans_num }}</span>
          <span v-else>{{ amountFormat(scope.row.actual_fans_num/10000) }}w</span>
        </template>
      </el-table-column>
      <el-table-column label="阶级" prop="level" align="left" min-width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.level }}</span>
        </template>
      </el-table-column>
      <el-table-column label="主页链接" prop="link_url" align="left" min-width="100">
        <template slot-scope="scope">
          <el-link :href="scope.row.link_url" class="lh-color" type="primary" target="_blank">点击打开</el-link>
        </template>
      </el-table-column>
      <el-table-column label="合作驳回次数" prop="celeb_rejected_num" align="left" min-width="100"/>
      <el-table-column label="平台账号状态" prop="status_name" align="left" min-width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.status_name }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label='上一次推广时间' prop='last_work_time' align="left" min-width="140">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.last_work_time,"{y}-{m}-{d}") }}</span>
        </template>
      </el-table-column>
      <el-table-column label='上一次推广金额' prop='last_work_amount' align="right" min-width="140">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.last_work_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label='推广总数' prop='history_work_times' align="right" min-width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.history_work_times }}</span>
        </template>
      </el-table-column>
      <el-table-column label='平均推广金额' prop='average_work_amount' align="right" min-width="100">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.average_work_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label='平均推广金额' prop='average_work_amount' align="right" min-width="100">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.average_work_amount) }}</span>
        </template>
      </el-table-column> -->
      <el-table-column label="每周发布频率" prop="weekly_frequency" align="left" min-width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.weekly_frequency }}</span>
        </template>
      </el-table-column>
      <el-table-column label="主平台标记" prop="average_work_amount" align="left" min-width="100">
        <template slot-scope="scope">
          <span v-if="scope.row.is_main">主平台</span>
          <el-button v-else type="text" @click="handleSetMain(scope.row)">设为主平台</el-button>
        </template>
      </el-table-column>
      <el-table-column label="操作" prop="handle" align="center" min-width="100">
        <template slot-scope="scope">
          <el-button type="text" @click="handleEdit(scope.row)">编辑</el-button>
          <el-button type="text" @click="handleDelete(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <InternetCelebrityPlatformCreate ref="InternetCelebrityPlatformCreate" :action-type="actionType" :platform_id="activeTableRow.id" :celebrity_id="objInfo.id" :celebrity_name="objInfo.nick_name" @getList="getList"/>
  </div>
</template>

<script>
import {
  GetCelebrityPlatformList,
  SetMainPlatform
} from '@/api/internetCelebrityRoom/internetCelebrityPlatform'
import { DeleteCelebrityPlatformInfo } from '@/api/internetCelebrityRoom/internetCelebrityPlatform'
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination'
import InternetCelebrityPlatformCreate from '../../InternetCelebrityPlatform/components/InternetCelebrityPlatformCreate'
export default {
  name: 'InternetCelebrityInfoPlatform',
  components: { Pagination, InternetCelebrityPlatformCreate },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    objInfo: {
      type: Object
    }
  },
  data() {
    return {
      tableKey: 1,
      listLoading: false,
      list: [],
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1
      }, // 搜索条件
      actionType: 'edit',
      activeTableRow: {}
    }
  },
  mounted() {
    this.getList()
  },
  methods: {
    getList() {
      this.listLoading = true
      GetCelebrityPlatformList({ celebrity_id: this.objInfo.id, ...this.listQuery }).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message, duration: '5000'
          })
        }
      })
    },
    handleEdit(row) {
      this.activeTableRow = row
      this.$nextTick(() => {
        this.$refs['InternetCelebrityPlatformCreate'].handleOpen()
      })
    },
    handleDelete(row) {
      this.$confirm('确定删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        DeleteCelebrityPlatformInfo({ id: row.id }).then(response => {
          this.listLoading = false
          if (response.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '删除成功!'
            })
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }).catch(() => {})
    },
    // 平台红人详情
    handleView(record) {
      this.$router.push({
        path: '/media/internetCelebrityPlatformDetail',
        query: {
          id: record.id,
          nick_name: record.nick_name,
          t: +new Date(),
          parent_t: this.$route.query.parent_t,
          backUrl: 'internetCelebrityPlatform'
        }
      })
    },
    handleSetMain(row) {
      this.$confirm('是否设为主平台?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        SetMainPlatform({ id: row.id }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '保存成功!'
            })
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message, duration: '5000'
            })
          }
        })
      }).catch(() => {

      })
    },
    parseTime,
    amountFormat
  }
}
</script>
