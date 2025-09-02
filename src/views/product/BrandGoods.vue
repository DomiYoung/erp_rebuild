<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input
        v-model="listQuery.brand_name"
        v-trim
        placeholder="品牌名称/品牌简称"
        clearable
        filterable
        style="width: 150px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-input
        v-model="listQuery.nc_brand_no"
        v-trim
        placeholder="NC编码"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-select
        v-model="listQuery.is_internal"
        v-trim
        clearable
        filterable
        placeholder="是否内部品牌"
        style="width: 120px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in is_internal_list"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
      <el-select
        v-model="listQuery.is_private"
        v-trim
        clearable
        filterable
        placeholder="是否自有品牌"
        style="width: 120px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in is_private_list"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
      <el-select
        v-model="listQuery.brand_type"
        v-trim
        clearable
        filterable
        placeholder="品牌类别"
        style="width: 120px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in brandtypeList"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        />
      </el-select>
      <el-select
        v-model="listQuery.state_brand"
        v-trim
        clearable
        filterable
        placeholder="品牌状态"
        style="width: 100px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in state_brand_list"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-search"
        @click="handleFilter"
      >搜索</el-button>
    </div>
    <el-table
      ref="table"
      :key="tableKey"
      v-loading="listLoading"
      :data="list"
      :height="height"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @sort-change="sortChange"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
    >
      <el-table-column label="序号" type="index" width="50" />
      <el-table-column
        label="品牌ID"
        sortable="custom"
        width="100"
        prop="brand_code"
        align="left"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.brand_code }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="品牌名称"
        width="200"
        prop="brand_name"
        align="left"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="财务品牌缩写"
        width="110"
        prop="finance_brand_no"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.finance_brand_no }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="NC编码"
        width="110"
        prop="nc_brand_no"
        align="left"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.nc_brand_no }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="所属国家"
        width="100"
        prop="country"
        align="left"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.country }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="是否内部品牌"
        width="100"
        prop="is_internal"
        align="center"
      >
        <template slot-scope="scope">
          <el-tag v-if="scope.row.is_internal=='Y'" type="primary">是</el-tag>
          <el-tag v-if="scope.row.is_internal=='N'" type="danger">否</el-tag>
        </template>
      </el-table-column>
      <el-table-column
        label="是否自有品牌"
        width="100"
        prop="is_private"
        align="center"
      >
        <template slot-scope="scope">
          <el-tag v-if="scope.row.is_private=='Y'" type="primary">是</el-tag>
          <el-tag v-if="scope.row.is_private=='N'" type="danger">否</el-tag>
        </template>
      </el-table-column>
      <el-table-column
        label="品牌类别"
        width="100"
        prop="brand_type"
        align="left"
      >
        <template slot-scope="scope">
          <span>{{ changeType(scope.row.brand_type) }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="是否独家代理"
        width="100"
        prop="is_exclusive_agency"
        align="center"
      >
        <template slot-scope="scope">
          <el-tag v-if="scope.row.is_exclusive_agency=='Y'" type="primary">是</el-tag>
          <el-tag v-if="scope.row.is_exclusive_agency=='N'" type="danger">否</el-tag>
        </template>
      </el-table-column>
      <el-table-column
        label="币种"
        width="90"
        prop="currency_code"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.currency_code }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="帐期(天)"
        sortable="custom"
        width="100"
        prop="payment_days"
        align="right"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.payment_days }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="是否分期付款"
        width="100"
        prop="is_instalments"
        align="center"
      >
        <template slot-scope="scope">
          <el-tag v-if="scope.row.is_instalments=='Y'" type="primary">是</el-tag>
          <el-tag v-if="scope.row.is_instalments=='N'" type="danger">否</el-tag>
        </template>
      </el-table-column>
      <el-table-column
        label="首款比例"
        sortable="custom"
        width="100"
        prop="first_pay_rate"
        align="right"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.first_pay_rate }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="尾款比例"
        sortable="custom"
        width="100"
        prop="last_pay_rate"
        align="right"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.last_pay_rate }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="品牌状态"
        width="100"
        prop="state_brand"
        align="center"
      >
        <template slot-scope="scope">
          <el-tag v-if="scope.row.state_brand=='0'" type="primary">正常</el-tag>
          <el-tag v-if="scope.row.state_brand=='1'" type="danger">停用</el-tag>
        </template>
      </el-table-column>
      <el-table-column
        label="品牌编号（简称）"
        sortable="custom"
        width="150"
        prop="wdt_brand_no"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.wdt_brand_no }}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleEdit(activeTableRow)"
        >
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-document"
        >
          <Log :id="activeTableRow.id" show-type="text" type="brand_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="type==1?'新增':'修改'" :visible.sync="dialogFormVisible" :append-to-body="true">
      <el-form
        ref="send"
        :rules="rules"
        :model="formdata"
        label-position="left"
        label-width="110px"
      >
        <el-row>
          <el-col :span="12" style="padding:0 10px 0 0 ">
            <el-form-item label="品牌名称" prop="brand_name">
              <el-input
                v-model="formdata.brand_name"
                v-trim
                type="text"
                placeholder="品牌名称"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12" style="padding:0 10px 0 0 ">
            <el-form-item label="品牌编号简称" prop="wdt_brand_no">
              <el-input
                v-model="formdata.wdt_brand_no"
                v-trim
                type="text"
                placeholder="品牌简称"
                disabled
              />
            </el-form-item>
          </el-col>
          <el-col :span="12" style="padding:0 10px 0 0 ">
            <el-form-item label="所属国家" prop="country">
              <el-select
                v-model="formdata.country"
                v-trim
                clearable
                filterable
                placeholder="所属国家"
              >
                <el-option
                  v-for="item in countryList"
                  :key="item.country_code"
                  :label="item.country_name_cn"
                  :value="item.country_name_cn"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12" style="padding:0 10px 0 0 ">
            <el-form-item label="品牌类别" prop="brand_type">
              <el-select
                v-model="formdata.brand_type"
                v-trim
                clearable
                filterable
                placeholder="品牌类别"
              >
                <el-option
                  v-for="item in brandtypeList"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12" style="padding:0 10px 0 0 ">
            <el-form-item label="是否内部品牌" prop="is_internal">
              <el-checkbox
                v-model="formdata.is_internal"
                v-trim
                label="是否内部品牌"
                true-label="Y"
                false-label="N"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12" style="padding:0 10px 0 0 ">
            <el-form-item label="是否自有品牌" prop="is_private">
              <el-checkbox
                v-model="formdata.is_private"
                v-trim
                label="是否自有品牌"
                true-label="Y"
                false-label="N"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12" style="padding:0 10px 0 0 ">
            <el-form-item label="是否分期付款" prop="is_instalments">
              <el-checkbox
                v-model="formdata.is_instalments"
                v-trim
                label="是否分期付款"
                true-label="Y"
                false-label="N"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12" style="padding:0 10px 0 0 ">
            <el-form-item label="账期（天）" prop="payment_days">
              <el-input
                v-model="formdata.payment_days"
                v-trim
                type="text"
                placeholder="账期（天）"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12" style="padding:0 10px 0 0 ">
            <el-form-item label="币种" prop="payment_days">
              <el-select
                v-model="formdata.currency_code"
                v-trim
                style="width:200px;"
                clearable
                filterable
                placeholder="币种"
              >
                <el-option
                  v-for="item in currencyList"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12" style="padding:0 10px 0 0 ">
            <el-form-item label="首款比例" prop="length_of_employment">
              <el-input
                v-model="formdata.first_pay_rate"
                v-trim
                type="text"
                placeholder="首款比例"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12" style="padding:0 10px 0 0 ">
            <el-form-item label="尾款比例" prop="last_pay_rate">
              <el-input
                v-model="formdata.last_pay_rate"
                v-trim
                type="text"
                placeholder="尾款比例"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12" style="padding:0 10px 0 0 ">
            <el-form-item label="财务品牌缩写" prop="finance_brand_no">
              <el-input
                v-model="formdata.finance_brand_no"
                v-trim
                type="text"
                placeholder="财务品牌缩写"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12" style="padding:0 10px 0 0 ">
            <el-form-item label="品牌状态" prop="payment_days">
              <el-select
                v-model="formdata.state_brand"
                v-trim
                style="width:200px;"
                clearable
                filterable
                placeholder="币种"
              >
                <el-option
                  v-for="item in state_brand_list"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12" style="padding:0 10px 0 0 ">
            <el-form-item label="NC编码" prop="nc_brand_no">
              <el-input
                v-model="formdata.nc_brand_no"
                v-trim
                type="text"
                placeholder="NC编码"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply()">确定</el-button>
      </div>
    </el-dialog>
    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList"
    />
  </div>
</template>
<script>
import { GetBaseDataByCodetype, GetCountryList } from '@/api/common'
import { GetBrandList, SaveBrandInfo } from '@/api/product'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Log from '@/components/Log'
import Contextmenu from '@/components/Contextmenu'
export default {
  name: 'BrandGoods',
  components: { Pagination, Log, Contextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default: 700
    }
  },
  data() {
    return {
      activeTableRow: {},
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
      brandtypeList: [],
      countryList: [],
      is_internal_list: [{ label: '是', value: 'Y' }, { label: '否', value: 'N' }],
      is_private_list: [{ label: '是', value: 'Y' }, { label: '否', value: 'N' }],
      state_brand_list: [{ label: '正常', value: 0 }, { label: '停用', value: 1 }],
      state_brand: [],
      currencyList: [],
      dialogFormVisible: false,
      formdata: {},
      type: 1
    }
  },
  computed: {
    rules: function() {
      const rules = {
        brand_name: [
          { required: true, message: '请填写品牌名称', trigger: 'blur' }
        ],
        finance_brand_no: [
          { required: true, message: '请填写财务品牌缩写', trigger: 'blur' }
        ]
      }
      return rules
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 获取列表
    getList() {
      this.listLoading = true
      GetBrandList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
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
      GetBaseDataByCodetype({ codetype: 'brand_type' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.brandtypeList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetCountryList().then(response => {
        if (response.data.res_status_code === '0') {
          this.countryList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'currency' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.currencyList = response.data.res_content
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
      if (order === 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order === 'ascending') {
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
    handleEdit(item) {
      this.dialogFormVisible = true
      this.type = 2
      this.formdata = Object.assign({}, item) // copy obj
    },
    changeType(i) {
      var name = ''
      this.brandtypeList.forEach(element => {
        if (element.value === i) {
          name = element.name
        }
      })
      return name
    },
    submitApply() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          SaveBrandInfo(this.formdata).then(response => {
            if (response.data.res_status_code === '0') {
              this.dialogFormVisible = false
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        }
      })
    }
  }
}
// {"search":[{"type":"input","placeholder":"品牌名","model":"brand_name","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"商品编码","model":"goods_no"},{"type":"input","placeholder":"商品名称","model":"goods_name"},{"type":"select","placeholder":"品牌类别","model":"brand_type","data":"brandtypeList","func":"GetBaseDataByCodetype","label":"name","value":"value"}],"add":{"show":true,"link":""},"table":[{"label":"品牌名称","prop":"brand_name","content":"brand_name","type":"text"},{"prop":"brand_code","content":"brand_code","type":"text","label":"品牌编码"},{"prop":"country","content":"country","type":"text","label":"国家"},{"prop":"is_internal","content":"is_internal","type":"tag","label":"是否内部品牌","enum":[{"type":"primary","status_code":"Y","status":"是"},{"type":"primary","status_code":"N","status":"否"}]},{"label":"品牌类别","prop":"brand_type","content":"brand_type","type":"text"},{"label":"币种","prop":"currency_code","content":"currency_code","type":"text"},{"label":"账期","prop":"payment_days","content":"payment_days","type":"text"},{"label":"是否分期付款","prop":"is_instalments","content":"is_instalments","type":"tag","enum":[{"type":"primary","status_code":"Y","status":"是"},{"type":"primary","status_code":"N","status":"否"}]},{"prop":"first_pay_rate","label":"首款比例","content":"first_pay_rate","type":"text"},{"label":"尾款比例","prop":"last_pay_rate","content":"last_pay_rate","type":"text"}],"name":"brandGoods","file":"product","pagesize":"50","port":"GetBrandList"}
</script>

