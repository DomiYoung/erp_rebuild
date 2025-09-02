<template>
  <div id="ContactInfo" class="ContactInfo">
    <el-button class="filter-item" icon="el-icon-plus" type="primary" v-if="showOperate" @click="add()">新增联系人信息</el-button>
    <el-table
      :data="tableData"
      style="width: 100%"
      :row-style="rowStyle"
      class="tableRowClassNameWarehouse"
      :row-class-name="rowClassStyle"
      header-cell-class-name="headerstyle"
      border
    >
      <el-table-column label="操作" width="120" v-if="showOperate">
        <template slot-scope="scope">
          <el-button type="text" size="large" icon="el-icon-edit-outline" @click="edit(scope.row)"></el-button>
          <el-button type="text" size="large" icon="el-icon-delete" @click.native.prevent="del(scope.$index, scope.row)"></el-button>
        </template>
      </el-table-column>
      <el-table-column label="联系人姓名" prop="contacts_name" align="center">
        <template slot-scope="scope">
          <div v-if="scope.row.operation_type === 'delete'" style="text-decoration: line-through">{{ scope.row.contacts_name }}</div>
          <div v-if="scope.row.operation_type === 'update' && scope.row.change_list.includes('contacts_name')" style="background: #b4fdfd; height: 40px; line-height: 40px">
            {{ scope.row.contacts_name }}
          </div>
          <div v-else-if="scope.row.operation_type === 'update'">{{ scope.row.contacts_name }}</div>
          <div v-if="scope.row.operation_type === 'unchanged'">{{ scope.row.contacts_name }}</div>
          <div v-if="scope.row.operation_type === 'insert'">{{ scope.row.contacts_name }}</div>
          <div v-if="scope.row.operation_type === undefined">{{ scope.row.contacts_name }}</div>
        </template>
      </el-table-column>
      <el-table-column label="性别" prop="contacts_sex" align="center">
        <template slot-scope="scope">
          <!-- <div v-if="scope.row.contacts_sex === 1">男</div>
          <div v-if="scope.row.contacts_sex === 0">女</div> -->

          <div v-if="scope.row.operation_type === 'delete'" style="text-decoration: line-through">{{ scope.row.contacts_sex === 1 ? '男' : '女' }}</div>
          <div v-if="scope.row.operation_type === 'update' && scope.row.change_list.includes('contacts_sex')" style="background: #b4fdfd; height: 40px; line-height: 40px">
            {{ scope.row.contacts_sex === 1 ? '男' : '女' }}
          </div>
          <div v-else-if="scope.row.operation_type === 'update'">{{ scope.row.contacts_sex === 1 ? '男' : '女' }}</div>
          <div v-if="scope.row.operation_type === 'unchanged'">{{ scope.row.contacts_sex === 1 ? '男' : '女' }}</div>
          <div v-if="scope.row.operation_type === 'insert'">{{ scope.row.contacts_sex === 1 ? '男' : '女' }}</div>
          <div v-if="scope.row.operation_type === undefined">{{ scope.row.contacts_sex === 1 ? '男' : '女' }}</div>
        </template>
      </el-table-column>
      <el-table-column label="联系人电话" prop="contacts_phone" align="center">
        <template slot-scope="scope">
          <div v-if="scope.row.operation_type === 'delete'" style="text-decoration: line-through">{{ scope.row.contacts_phone }}</div>
          <div v-if="scope.row.operation_type === 'update' && scope.row.change_list.includes('contacts_phone')" style="background: #b4fdfd; height: 40px; line-height: 40px">
            {{ scope.row.contacts_phone }}
          </div>
          <div v-else-if="scope.row.operation_type === 'update'">{{ scope.row.contacts_phone }}</div>
          <div v-if="scope.row.operation_type === 'unchanged'">{{ scope.row.contacts_phone }}</div>
          <div v-if="scope.row.operation_type === 'insert'">{{ scope.row.contacts_phone }}</div>
          <div v-if="scope.row.operation_type === undefined">{{ scope.row.contacts_phone }}</div>
        </template>
      </el-table-column>
      <el-table-column label="单位名称" prop="contacts_unit_name" align="center">
        <template slot-scope="scope">
          <div v-if="scope.row.operation_type === 'delete'" style="text-decoration: line-through">{{ scope.row.contacts_unit_name }}</div>
          <div v-if="scope.row.operation_type === 'update' && scope.row.change_list.includes('contacts_unit_name')" style="background: #b4fdfd; height: 40px; line-height: 40px">
            {{ scope.row.contacts_unit_name }}
          </div>
          <div v-else-if="scope.row.operation_type === 'update'">{{ scope.row.contacts_unit_name }}</div>
          <div v-if="scope.row.operation_type === 'unchanged'">{{ scope.row.contacts_unit_name }}</div>
          <div v-if="scope.row.operation_type === 'insert'">{{ scope.row.contacts_unit_name }}</div>
          <div v-if="scope.row.operation_type === undefined">{{ scope.row.contacts_unit_name }}</div>
        </template>
      </el-table-column>
      <el-table-column label="职务" prop="contacts_post" align="center">
        <template slot-scope="scope">
          <div v-if="scope.row.operation_type === 'delete'" style="text-decoration: line-through">{{ scope.row.contacts_post }}</div>
          <div v-if="scope.row.operation_type === 'update' && scope.row.change_list.includes('contacts_post')" style="background: #b4fdfd; height: 40px; line-height: 40px">
            {{ scope.row.contacts_post }}
          </div>
          <div v-else-if="scope.row.operation_type === 'update'">{{ scope.row.contacts_post }}</div>
          <div v-if="scope.row.operation_type === 'unchanged'">{{ scope.row.contacts_post }}</div>
          <div v-if="scope.row.operation_type === 'insert'">{{ scope.row.contacts_post }}</div>
          <div v-if="scope.row.operation_type === undefined">{{ scope.row.contacts_post }}</div>
        </template>
      </el-table-column>
      <el-table-column label="微信" prop="wechat_no" align="center">
        <template slot-scope="scope">
          <div v-if="scope.row.operation_type === 'delete'" style="text-decoration: line-through">{{ scope.row.wechat_no }}</div>
          <div v-if="scope.row.operation_type === 'update' && scope.row.change_list.includes('wechat_no')" style="background: #b4fdfd; height: 40px; line-height: 40px">
            {{ scope.row.wechat_no }}
          </div>
          <div v-else-if="scope.row.operation_type === 'update'">{{ scope.row.wechat_no }}</div>
          <div v-if="scope.row.operation_type === 'unchanged'">{{ scope.row.wechat_no }}</div>
          <div v-if="scope.row.operation_type === 'insert'">{{ scope.row.wechat_no }}</div>
          <div v-if="scope.row.operation_type === undefined">{{ scope.row.wechat_no }}</div>
        </template>
      </el-table-column>
      <el-table-column label="QQ" prop="contacts_qq" align="center">
        <template slot-scope="scope">
          <div v-if="scope.row.operation_type === 'delete'" style="text-decoration: line-through">{{ scope.row.contacts_qq }}</div>
          <div v-if="scope.row.operation_type === 'update' && scope.row.change_list.includes('contacts_qq')" style="background: #b4fdfd; height: 40px; line-height: 40px">
            {{ scope.row.contacts_qq }}
          </div>
          <div v-else-if="scope.row.operation_type === 'update'">{{ scope.row.contacts_qq }}</div>
          <div v-if="scope.row.operation_type === 'unchanged'">{{ scope.row.contacts_qq }}</div>
          <div v-if="scope.row.operation_type === 'insert'">{{ scope.row.contacts_qq }}</div>
          <div v-if="scope.row.operation_type === undefined">{{ scope.row.contacts_qq }}</div>
        </template>
      </el-table-column>
      <el-table-column label="电子信箱" prop="contacts_email" align="center">
        <template slot-scope="scope">
          <div v-if="scope.row.operation_type === 'delete'" style="text-decoration: line-through">{{ scope.row.contacts_email }}</div>
          <div v-if="scope.row.operation_type === 'update' && scope.row.change_list.includes('contacts_email')" style="background: #b4fdfd; height: 40px; line-height: 40px">
            {{ scope.row.contacts_email }}
          </div>
          <div v-else-if="scope.row.operation_type === 'update'">{{ scope.row.contacts_email }}</div>
          <div v-if="scope.row.operation_type === 'unchanged'">{{ scope.row.contacts_email }}</div>
          <div v-if="scope.row.operation_type === 'insert'">{{ scope.row.contacts_email }}</div>
          <div v-if="scope.row.operation_type === undefined">{{ scope.row.contacts_email }}</div>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog title="联系人信息" :visible.sync="visible" width="35%" :append-to-body="true" :close-on-click-modal="false">
      <el-form ref="form" :model="form" :rules="rules">
        <el-row :gutter="10">
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <el-form-item label="联系人姓名" label-width="35%" prop="contacts_name">
              <el-input v-trim v-model="form.contacts_name" autocomplete="off" style="width: 200px" />
            </el-form-item>
            <el-form-item label="性别" label-width="35%" prop="contacts_sex">
              <el-select v-trim v-model="form.contacts_sex" clearable filterable placeholder="请选择" style="width: 200px">
                <el-option v-for="item in sexArr" :key="item.value" :label="item.label" :value="item.value"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="联系人电话" label-width="35%" prop="contacts_phone">
              <el-input v-trim v-model="form.contacts_phone" autocomplete="off" style="width: 200px" />
            </el-form-item>
            <el-form-item label="单位名称" label-width="35%" prop="contacts_unit_name">
              <el-input v-trim v-model="form.contacts_unit_name" autocomplete="off" style="width: 200px" />
            </el-form-item>
            <el-form-item label="职务" label-width="35%" prop="contacts_post">
              <el-input v-trim v-model="form.contacts_post" autocomplete="off" style="width: 200px" />
            </el-form-item>
            <el-form-item label="微信" label-width="35%" prop="wechat_no">
              <el-input v-trim v-model="form.wechat_no" autocomplete="off" style="width: 200px" />
            </el-form-item>
            <el-form-item label="QQ" label-width="35%" prop="contacts_qq">
              <el-input v-trim v-model="form.contacts_qq" autocomplete="off" style="width: 200px" />
            </el-form-item>
            <el-form-item label="电子信箱" label-width="35%" prop="contacts_email">
              <el-input v-trim v-model="form.contacts_email" autocomplete="off" style="width: 200px" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <div slot="footer" class="dialog-footer">
        <el-button @click="cancle()">取 消</el-button>
        <el-button type="primary" @click="submit('form')">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
// import { deepClone } from '@/utils/index'
export default {
  props: {
    // 父辈向子辈传参
    showOperate: {
      type: Boolean,
      default: true
    }
  },
  name: 'ContactInfo',
  components: {
    // 组件的引用
  },
  data() {
    return {
      rowStyle: { height: '40px' },
      tableData: [],
      visible: false,
      form: {},
      editFlag: 0,
      sexArr: [
        { value: 1, label: '男' },
        { value: 0, label: '女' }
      ],
      rules: {
        contacts_name: [{ required: true, message: '请填写联系人姓名', trigger: 'blur' }],
        contacts_phone: [
          { required: true, message: '请填写联系人电话', trigger: 'blur' },
          {
            min: 0,
            max: 13,
            message: '最多不能超过13个字符',
            trigger: 'blur'
          },
          {
            pattern: /^[0-9\+\-\(\)\#\s]+$/g,
            message: '请输入正确的号码',
            trigger: 'blur'
          }
        ]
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
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  methods: {
    // 方法
    // 点击新增
    add() {
      this.editFlag = 0
      this.visible = true
    },
    edit(row) {
      this.editFlag = 1
      this.visible = true
      // this.form = deepClone(row)
      this.form = row
    },
    // 删除表格数据
    del(index, row) {
      this.$confirm('确定删除吗, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.tableData.splice(index, 1)
      })
    },
    // 提交添加信息
    submit(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          // 前端插入到表格中，不用调用接口
          if (this.editFlag === 0) {
            this.form.id = null
            this.tableData.push(this.form)
          }
          this.visible = false
          this.form = {}
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    // 取消
    cancle() {
      this.visible = false
      this.form = {}
    },
    // 改变表格的颜色
    rowClassStyle({ row, rowIndex }) {
      if (row.operation_type === 'insert' || row.operation_type === 'delete') {
        return 'active-row'
      }
    }
  }
}
</script>
<style lang="scss" scoped>
/deep/ .tableRowClassNameWarehouse .active-row {
  background: #b4fdfd;
}
</style>