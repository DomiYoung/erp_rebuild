<template>
  <div class="app-container">
    <div class="filter-container productList">
      <el-collapse v-trim v-model="activeNames">
        <el-collapse-item v-for="(item,index) in LabelList" :key="index" :title="item.proprety_name" :name="item.property_id">
          <el-tag v-for="(a,b) in item.values" :key="b" :type="a.checked?'success':'info'" class="mg_5 cp" size="mini" @click.native="a.checked?cancelTag(item.proprety_name,a.id):chooseTag(item.proprety_name,a.id)">{{ a.property_value }}</el-tag>
        </el-collapse-item>
      </el-collapse>
      <!-- <el-tabs size="mini" v-trim v-model="activeName" type="card">
        <el-tab-pane v-for="(item,index) in LabelList" :key="index" :label="item.proprety_name" :name="item.property_id">
          <el-tag class="mg_5 cp" size="mini" v-for="(a,b) in item.values" :key="b" :type="a.checked?'success':'info'" @click.native="a.checked?cancelTag(item.proprety_name,a.id):chooseTag(item.proprety_name,a.id)">{{a.property_value}}</el-tag>
        </el-tab-pane>
      </el-tabs> -->
      <div style="margin:15px 0 0 0 ">
        <el-input v-trim v-model="listQuery.goods_name" placeholder="货品名称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-select v-trim v-model="listQuery.brand_name" clearable filterable placeholder="品牌" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
          <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_name"/>
        </el-select>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-refresh" @click="handleReset">重置</el-button>
      </div>

    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="height"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @sort-change="sortChange">
      <el-table-column label="货品编码" width="120" sortable="custom" prop="goods_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="品牌名称" width="120" sortable="custom" prop="brand_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="货品名称" width="420" sortable="custom" prop="goods_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="零售价" width="120" sortable="custom" prop="retail_price" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.retail_price }}</span>
        </template>
      </el-table-column>
      <el-table-column label="市场价" width="120" sortable="custom" prop="market_price" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.market_price }}</span>
        </template>
      </el-table-column>
      <el-table-column label="标签" prop="properties" align="left">
        <template slot-scope="scope">
          <!-- <span>{{ Changeproperties(scope.row.properties)}}</span> -->
          <el-tag v-for="(a,b) in scope.row.properties" :key="b" :type="a.checked?'success':'info'" class="mg_5 cp" size="mini">{{ a.property_value }}</el-tag>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import { GetProductLabelList, GetProductListByLabels } from '@/api/product'
import { GetBrandList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
export default {
  name: 'ProductList',
  components: { Pagination },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      LabelList: [],
      brandList: [],
      activeNames: ['1'],
      properties: {}
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    // this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.list = []
      this.total = 0
      var properties = []
      for (var i in this.properties) {
        if (this.properties[i]) {
          properties.push(this.properties[i])
        }
      }
      if (properties.length <= 0) {
        this.$message({
          type: 'error',
          message: '请至少选择一个标签'
        })
        return false
      }
      this.listLoading = true
      this.listQuery.properties = properties.join(',')
      GetProductListByLabels(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          var list = response.data.res_content.data_list
          list.forEach(element => {
            for (var i in this.properties) {
              element.properties.forEach(a => {
                if (this.properties[i] == a.id) {
                  a.checked = true
                }
              })
            }
          })
          this.list = list
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetProductLabelList().then(response => {
        if (response.data.res_status_code == 0) {
          var LabelList = response.data.res_content
          var list = []
          LabelList.forEach(element => {
            const labelitem = element.values
            labelitem.forEach(item => {
              item.checked = false
            })
            list.push(element.property_id)
          })
          this.LabelList = LabelList
          this.activeNames = list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBrandList().then(response => {
        if (response.data.res_status_code == 0) {
          this.brandList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    sortChange(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery.direction = 'asc'
      } else {
        this.listQuery.direction = ''
      }
      this.listQuery.order_by = prop
      this.getList()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    parseTime(row, column) {
      if (column.property == 'update_time') return parseTime(row.update_time)
    },
    Changeproperties(a) {
      var label = []
      a.forEach(element => {
        label.push(element.property_value)
      })
      return label.join(',')
    },
    chooseTag(name, row) {
      this.$set(this.properties, name, row)
      var LabelList = Object.assign(this.LabelList, {})
      LabelList.forEach(element => {
        if (element.proprety_name == name) {
          const labelitem = element.values
          labelitem.forEach(item => {
            if (row == item.id) {
              item.checked = true
            } else {
              item.checked = false
            }
          })
        }
      })
      this.LabelList = LabelList
    },
    cancelTag(name, row) {
      this.$set(this.properties, name, '')
      var LabelList = Object.assign(this.LabelList, {})
      LabelList.forEach(element => {
        if (element.proprety_name == name) {
          const labelitem = element.values
          labelitem.forEach(item => {
            if (row == item.id) {
              item.checked = false
            } else {
              item.checked = false
            }
          })
        }
      })
      this.LabelList = LabelList
    },
    handleReset() {
      this.properties = {}
      var LabelList = Object.assign(this.LabelList, {})
      LabelList.forEach(element => {
        const labelitem = element.values
        labelitem.forEach(item => {
          item.checked = false
        })
      })
      this.LabelList = LabelList
    }
  }
}
// {"search":[],"add":{"show":false,"link":""},"table":[{"label":"税费种类","content":"name","prop":"code_type","type":"text"},{"prop":"value","content":"value","type":"text","label":"税率"},{"prop":"memo","content":"memo","type":"text","label":"备注"},{"label":"更新人","prop":"update_user_name","content":"update_user_name","type":"text"},{"label":"更新时间","prop":"update_time","type":"time","content":"update_time"}],"name":"taxRate","file":"tax","pagesize":"20","port":"QueryTaxRateConfig"}
</script>
<style lang='scss' scoped>
/deep/.productList .el-collapse-item__header {
  height: 30px;
  line-height: 30px;
}
/deep/.productList .el-collapse-item__arrow {
  line-height: 30px;
}
/deep/.productList .el-collapse-item__content {
  padding-bottom: 0;
}
/deep/.productList .el-tabs__header {
  margin: 0;
}
/deep/.productList .el-tabs__nav-next,
.el-tabs__nav-prev {
  line-height: 30px;
}
/deep/.productList .el-tabs__item {
  padding: 0 10px;
  height: 30px;
  line-height: 30px;
}
</style>

