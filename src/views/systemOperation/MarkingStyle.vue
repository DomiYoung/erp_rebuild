<template>
  <div v-loading="listLoading" class="app-container">
    <el-row :gutter="20">
      <el-col :span="16">
        <el-card class="box-card">
          <div slot="header" class=" flex_between_center">
            <span>订单打标</span>
          </div>
          <div style="padding:20px 0">
            <el-input v-trim v-model="listQuery1.trade_no" placeholder="订单号" clearable filterable style="width: 200px;" class="filter-item" />
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-wind-power" @click="handleSearch">打标</el-button>
          </div>
          <div v-loading="loading1" element-loading-background="rgba(0, 0, 0, 0.12)" element-loading-text="加载中…" element-loading-spinner="el-icon-loading" class="content_bg">
            <p v-if="content1.flag_name">
              <span class="bold fz-m"> 标签名称：</span>
              <el-tag type="warning" effect="dark" size="small">{{ content1.flag_name }}</el-tag>
            </p>
            <div v-if="content1.mark_log">
              <span class="bold fz-m">打标日志：</span>
              <span v-if="content1.loglist.length==0">{{ content1.mark_log }}</span>
              <div v-for="item in content1.loglist" :key="item" class="mg_5 flex_start_center fz-s">
                {{ item.slice(0,item.indexOf('【')) }}
                <el-tag type="danger" effect="dark" size="small" class="mg_0_10">{{ item.slice(item.indexOf('【'),item.indexOf('】')+1) }}</el-tag>{{ (item.slice(item.indexOf('】')+1)) }}
              </div>
            </div>
          </div>
        </el-card>
        <el-card class="box-card" style="margin:10px 0 0 0">
          <div slot="header" class=" flex_between_center">
            <span>批量打标</span>
          </div>
          <div style="padding:20px 0">
            <el-select v-trim v-model="listQuery.shop_no_list" clearable filterable multiple placeholder="选择店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
              <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
            </el-select>
            <el-select v-trim v-model="listQuery.warehouse_no_list" clearable filterable multiple placeholder="选择仓库" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
              <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
            </el-select>
            <el-select v-trim v-model="listQuery.tag_value_list" clearable filterable multiple placeholder="选择标签" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
              <el-option v-for="item in list" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
            <el-select v-trim v-model="listQuery.trade_status_list" clearable filterable multiple placeholder="选择订单状态" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
              <el-option v-for="item in trade_status" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
            <el-date-picker v-trim v-model="listQuery.time" type="daterange" unlink-panels value-format="yyyy-MM-dd" range-separator="至" class="filter-item" start-placeholder="下单日期起" end-placeholder="下单日期止"/>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleSearchMore">查询</el-button>

          </div>
          <div v-loading="loading2" :element-loading-text="loadingtext" element-loading-background="rgba(0, 0, 0, 0.12)" class="content_bg">
            <p v-if="content" class="fz-m">
              有
              <span class="bold fz-l mg_0_10 addcolor">{{ content.renewMarkCount }}</span>条订单待重新打标
              <el-button :disabled="content.renewMarkCount>0?false:true" type="success" icon="el-icon-wind-power" size="mini" @click="reDo">重新打标</el-button>
            </p>
            <p v-if="content" class="fz-m">目前Queue中还有
            <span class="bold fz-l mg_0_10 addcolor">{{ content.todoCount }}</span>条待处理</p>
            <p v-if="content" class="fz-m">预计花费
              <span class="bold fz-l mg_0_10 addcolor">{{ content.timedes }}</span>
            </p>

          </div>

        </el-card>
        <el-card class="box-card" style="margin:10px 0 0 0">
          <div slot="header" class="flex_between_center">
            <span>重置打标基础数据</span>
          </div>
          <div style="padding:20px 0">
            <el-select v-trim v-model="base_data_id" clearable filterable placeholder="选择数据类型" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
              <el-option v-for="item in data_type" :key="item.base_data_id" :label="item.data_desc" :value="item.base_data_id"/>
            </el-select>
            <el-button v-waves class="filter-item" type="primary" @click="handleReset">重置</el-button>
          </div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card class="box-card">
          <div slot="header" class=" flex_between_center">
            <span>打标配置</span>
            <div>
              <Log :id="'trade_label_print_step_priority_change'" type="trade_label_print_step_priority" />
              <el-button type="primary" size="mini" @click="saveList">保存</el-button>
            </div>
          </div>
          <el-divider content-position="left">拖拽可调整顺序</el-divider>
          <el-tree ref="tree" :data="list" :allow-drop="allowDrop" :props="defaultProps" node-key="base_detail_id" default-expand-all draggable @node-drag-end="nodeDragEnd">
            <span slot-scope="{ node, data }" class="custom-tree-node_db flex_between_center">
              <span>{{ node.label }}</span>
              <el-button :type="data.action_flag=='1'?'danger':'primary'" size="mini" @click="() => changeStatus(node,data)">
                {{ data.action_flag=='1'?'停用':'启用' }}
              </el-button>
            </span>
          </el-tree>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>
<script>
import {
  ReOrder,
  MarkForSingleTrade,
  GetMarkOrderInfoByCondition,
  MarkForBatch,
  GetTaskBaseDataList,
  ChangeTaskBaseDataTime
} from '@/api/systemOperation'
import {
  GetBaseDataByCodetype,
  GetShopByUser,
  GetWarehouseList
} from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import Log from '@/components/Log'
import { parseTime } from '@/utils/index'
export default {
  name: 'MarkingStyle',
  components: { Log },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      listLoading: false,
      list: [],
      defaultProps: {
        children: 'children',
        label: 'name'
      },
      shopList: [],
      warehouseList: [],
      trade_status: [],
      listQuery1: {
        trade_no: ''
      },
      listQuery: {
        trade_status_list: ['30'],
        time: [
          parseTime(
            new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
            '{y}-{m}-{d}'
          ),
          parseTime(new Date(new Date().getTime()), '{y}-{m}-{d}')
        ]
      }, // 搜索条件
      content1: '',
      content: '',
      loading1: false,
      loading2: false,
      loadingtext: '加载中…',
      data_type: [],
      base_data_id: []
    }
  },
  mounted() {},
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    // 获取列表
    getList() {
      GetBaseDataByCodetype({
        codetype: 'trade_label_print_step_priority'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetShopByUser().then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetWarehouseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({
        codetype: 'trade_status'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.trade_status = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetTaskBaseDataList({
        task_name: 'LabelPrinting'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.data_type = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    allowDrop(draggingNode, dropNode, type) {
      if (draggingNode.level === dropNode.level) {
        return type === 'prev' || type === 'next'
      } else {
        return type === 'prev' || type === 'next' || type === 'inner'
      }
    },
    nodeDragEnd() {},
    changeStatus(node, data) {
      this.list.forEach(element => {
        if (data.value == element.value) {
          if (element.action_flag == '1') {
            element.action_flag = '0'
          } else {
            element.action_flag = '1'
          }
        }
      })
    },
    // 保存配置
    saveList() {
      const list = Object.assign([], this.list)
      list.forEach((element, index) => {
        element.order_by = index
      })
      ReOrder({
        base_list: this.list
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '修改成功'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 对单个订单打标
    handleSearch() {
      this.loading1 = true
      MarkForSingleTrade({
        trade_no: this.listQuery1.trade_no
      }).then(response => {
        this.loading1 = false
        if (response.data.res_status_code == 0) {
          this.content1 = response.data.res_content
          if (response.data.res_content.mark_log.indexOf('判断打【') > -1) {
            const loglist = response.data.res_content.mark_log.split(' 判断打【')
            const loglist1 = []
            loglist.forEach(element => {
              if (element !== '') {
                loglist1.push(' 判断打【' + element)
              }
            })
            this.content1.loglist = loglist1
          } else {
            this.content1.loglist = []
          }
        } else {
          this.content1 = {}
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleSearchMore() {
      this.loading2 = true
      this.loadingtext = '加载中…'
      this.listQuery.start_trade_time = this.listQuery.time[0]
      this.listQuery.end_trade_time = this.listQuery.time[1]
      GetMarkOrderInfoByCondition(this.listQuery).then(response => {
        this.loading2 = false
        if (response.data.res_status_code == 0) {
          const content = response.data.res_content
          content.timedes =
            Math.floor(content.time / 3600) +
            '时' +
            Math.floor(Math.floor(content.time % 3600) / 60) +
            '分' +
            content.time % 60 +
            '秒'
          this.content = content
        } else {
          this.content = {}
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    reDo() {
      this.loading2 = true
      this.loadingtext = '正在往队列中插入打标订单'
      MarkForBatch(this.listQuery).then(response => {
        this.loading2 = false
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '开始重新打标'
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    parseTime,
    handleReset() {
      ChangeTaskBaseDataTime({
        base_data_id: this.base_data_id
      }).then(response => {
        this.loading2 = false
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '已重置'
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.custom-tree-node_db {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  padding-right: 8px;
  margin: 3px 0;
}
/deep/.el-tree-node {
  margin: 3px 0;
}
/deep/.el-card__body {
  padding: 0 20px;
}
.content_bg {
  min-height: 200px;
  background-color: #eaf1ee;
  margin: 0 0 20px 0;
  padding: 30px;
}
</style>

