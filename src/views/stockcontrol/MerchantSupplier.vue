<template>
  <div class="app-container">
    <split-pane :style="{height:height}" :default-percent="70" split="horizontal">
      <template slot="paneL">
        <div class="filter-container">
          <el-select v-trim v-model="listQuery.shop_no" clearable filterable placeholder="店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in shopList" :key="item.value" :label="item.label" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.type" clearable filterable placeholder="批次" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in typelist" :key="item.name" :label="item.name" :value="item.name"/>
          </el-select>
          <el-input v-trim v-model="listQuery.phone" placeholder="联系方式" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.supplier_name" placeholder="供应商公司名" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.brand_name" placeholder="品牌名" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        </div>
        <el-table
          v-loading="listLoading"
          ref="table"
          :key="tableKey"
          :data="list"
          border
          fit
          stripe
          highlight-current-row
          style="width: 100%;" 
height="80%"
          class="tablestyle"
          header-cell-class-name="headerstyle"
          @row-contextmenu="openMenu"
          @row-click="openMenu">
          <el-table-column label="供应商公司名" sortable="custom" prop="supplier_name" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.supplier_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="联系人" sortable="custom" prop="contact" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.contact }}</span>
            </template>
          </el-table-column>
          <el-table-column label="联系方式" sortable="custom" prop="phone" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.phone }}</span>
            </template>
          </el-table-column>
          <el-table-column label="微信号" sortable="custom" prop="wechat_id" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.wechat_id }}</span>
            </template>
          </el-table-column>
          <el-table-column label="批次" sortable="custom" prop="type" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.type }}</span>
            </template>
          </el-table-column>
          <el-table-column label="备注" sortable="custom" prop="remark" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.remark }}</span>
            </template>
          </el-table-column>
        </el-table>
        <Contextmenu ref="menu" :offset-x="20" :offset-y="30">
          <div slot="menuList">
            <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleRemark(activeTableRow)">
              <span>备注</span>
            </el-dropdown-item>

          </div>
        </Contextmenu>
        <el-dialog :visible.sync="dialogListVisible" :append-to-body="true" title="品牌" width="70%">
          <el-table
            ref="table"
            :key="tableKey"
            :data="brand"
            :height="600"
            border
            fit
            stripe
            highlight-current-row
            style="width: 100%;"
            header-cell-class-name="headerstyle"
            @sort-change="sortChange">
            <el-table-column label="品牌" sortable="custom" prop="brand_name" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.brand_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="品牌资质" sortable="custom" prop="qualification_type" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.qualification_type }}</span>
              </template>
            </el-table-column>
            <el-table-column label="资质证明" sortable="custom" prop="qualification_cert_url" align="center">
              <template slot-scope="scope">
                <a v-for="(item,index) in scope.row.qualification_cert_url" :key="index" :href="item" target="view_window">
                <svg-icon class-name="link" icon-class="link" /> 点击查看</a>
              </template>
            </el-table-column>
            <el-table-column label="报价" sortable="custom" prop="price_file_url" align="center">
              <template slot-scope="scope">
                <a v-for="(item,index) in scope.row.price_file_url" :key="index" :href="item" target="view_window">
                <svg-icon class-name="link" icon-class="link" /> 点击查看</a>
              </template>
            </el-table-column>
          </el-table>
          <div slot="footer" class="dialog-footer">
            <el-button @click="dialogListVisible = false">取消</el-button>
          </div>
        </el-dialog>
        <el-dialog :visible.sync="dialogFormVisible" :append-to-body="true" title="备注" width="500px">
          <el-form ref="send" :model="formdata" label-position="right" label-width="100px">
            <el-form-item label="备注" prop="remark">
              <el-input v-trim v-model="formdata.remark" type="textarea" placeholder="备注" autosize/>
            </el-form-item>

          </el-form>
          <div slot="footer" class="dialog-footer">
            <el-button @click="dialogFormVisible = false">取消</el-button>
            <el-button type="primary" @click="submitApply()">确认</el-button>
          </div>
        </el-dialog>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
      </template>
      <template slot="paneR">
        <div style="background:white">
          <el-table
            ref="table"
            :key="tableKey"
            :data="brand"
            border
            fit
            stripe
            highlight-current-row
            style="width: 100%;"
            height="180"
            header-cell-class-name="headerstyle"
            class="tablestyle">
            <el-table-column label="品牌" prop="brand_name" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.brand_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="品牌资质" prop="qualification_type" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.qualification_type }}</span>
              </template>
            </el-table-column>
            <el-table-column label="贸易类型" prop="trade_type" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.trade_type }}</span>
              </template>
            </el-table-column>
            <el-table-column label="产地" prop="location" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.location }}</span>
              </template>
            </el-table-column>
            <el-table-column label="品类" prop="spec_type" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.spec_type }}</span>
              </template>
            </el-table-column>
            <el-table-column label="资质证明" prop="qualification_cert_url" align="center">
              <template slot-scope="scope">
                <a v-for="(item,index) in scope.row.qualification_cert_url" :key="index" :href="item" target="view_window">
                <svg-icon class-name="link" icon-class="link" /> 点击查看</a>
              </template>
            </el-table-column>
            <el-table-column label="报价" prop="price_file_url" align="center">
              <template slot-scope="scope">
                <a v-for="(item,index) in scope.row.price_file_url" :key="index" :href="item" target="view_window">
                <svg-icon class-name="link" icon-class="link" /> 点击查看</a>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </template>
    </split-pane>
  </div>
</template>
<script>
import {
  GetSupplierList,
  GetBrandListById,
  UpdateRemark
} from '@/api/stockcontrol'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import splitPane from 'vue-splitpane'
export default {
  name: 'MerchantSupplier',
  components: { Pagination, Contextmenu, splitPane },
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
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      brand: [],
      dialogListVisible: false,
      dialogFormVisible: false,
      formdata: {},
      shopList: [
        { label: '雯姑娘的窝', value: '091' },
        { label: '淼淼', value: '059' }
      ],
      typelist: []
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true
      GetSupplierList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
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
      GetBaseDataByCodetype({ codetype: 'supplier_invite_type' }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.typelist = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
      this.handleOpen()
    },
    // 打开弹窗并获取品牌信息
    handleOpen() {
      this.brand = []
      GetBrandListById({ id: this.activeTableRow.id }).then(response => {
        if (response.data.res_status_code == 0) {
          if (response.data.res_content.length > 0) {
            response.data.res_content.forEach(element => {
              if (element.price_file_url) { element.price_file_url = element.price_file_url.split(';') }
              if (element.qualification_cert_url) {
                element.qualification_cert_url = element.qualification_cert_url.split(
                  ';'
                )
              }
            })
          }
          this.brand = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleRemark() {
      this.dialogFormVisible = true
      this.formdata = Object.assign({}, this.activeTableRow)
    },
    // 备注
    submitApply() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          UpdateRemark(this.formdata).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '备注成功'
              })
              this.getList()
              this.dialogFormVisible = false
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    }
  }
}
// {"search":[{"type":"input","placeholder":"联系方式","model":"phone","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"供应商公司名","model":"supplier_name"}],"add":{"show":false,"link":""},"table":[{"label":"供应商公司名","prop":"supplier_name","type":"text","content":"supplier_name"},{"label":"联系人","prop":"contact","type":"text","content":"contact"},{"prop":"phone","content":"phone","label":"联系方式","type":"text"},{"label":"微信号","prop":"wechat_id","type":"text","content":"wechat_id"},{"label":"备注","prop":"remark","content":"remark","type":"text"}],"name":"MerchantSupplier","file":"stockcontrol","pagesize":"50","port":"GetSupplierList"}
</script>

<style scoped>
.app-container {
  padding: 20px;
  position: absolute;
  height: 100%;
  width: 100%;
  overflow: auto;
}
.components-container {
  position: relative;
  height: 100vh;
}

.left-container {
  background-color: #f38181;
  height: 100%;
}

.right-container {
  background-color: #fce38a;
  height: 200px;
}

.top-container {
  background-color: #fce38a;
  width: 100%;
  height: 100%;
}

.bottom-container {
  width: 100%;
  background-color: #95e1d3;
  height: 100%;
}
</style>
