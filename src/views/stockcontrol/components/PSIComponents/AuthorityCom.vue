<template>
  <div class="color_home">
    <!-- 备注弹框 -->
    <el-dialog
      v-if="dialogAuthorityVisible"
      :visible.sync="dialogAuthorityVisible"
      :append-to-body="true"
      title="FCST数量--修改人"
      width="30%">
      <!-- 表格 -->
      <el-table v-loading="tableLoading" :data="list" border>
        <el-table-column label="品牌" prop="brand_name" align="center" width="150"/>
        <el-table-column label="可修改的FCST数量的同事" prop="name" align="center">
          <template slot-scope="scope">
            <el-select v-trim v-model="scope.row['user_list']" :disabled="!authorityFcst" filterable placeholder="请选择" multiple clearable class="width">
              <el-option v-for=" p in userList" :key="p.user_id" :label="p.user_name" :value="p.user_id" />
            </el-select>
          </template>
        </el-table-column>
      </el-table>
      <p class="bluepre">选择的同事，只能是拥有 <span class="underline">"采购需求计划组"</span> 角色的人！</p>
      <div slot="footer" class="dialog-footer mt_15">
        <el-button @click="dialogAuthorityVisible = false">取 消</el-button>
        <el-button :loading="loading" type="primary" @click="handleSubmit">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  SavePsiUserBrandList,
  GetPsiUserBrandList,
  GetPsiRoleUserList
} from '@/api/stockcontrol'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  data() {
    return {
      dialogAuthorityVisible: false,
      loading: false,
      userList: [],
      list: [],
      tableLoading: false,
      authorityFcst: checkPermissionByMeta('authorityFcst', this.$route.meta.page_functions) === '9'
    }
  },
  created() {
    this.getPsiRoleUserList()
  },
  methods: {
    // 备注弹框
    openHandle() {
      this.dialogAuthorityVisible = true
      this.getPsiUserBrandList()
    },

    // 获取表格数据
    getPsiUserBrandList() {
      this.tableLoading = true
      GetPsiUserBrandList().then(res => {
        if (+res.data.res_status_code === 0) {
          this.list = res.data.res_content
        }
      }).finally(() => {
        this.tableLoading = false
      })
    },

    // 获取下拉数据
    getPsiRoleUserList() {
      GetPsiRoleUserList().then(res => {
        if (+res.data.res_status_code === 0) {
          this.userList = res.data.res_content
        }
      })
    },

    // 保存处理
    handleSubmit() {
      this.loading = true
      SavePsiUserBrandList(this.list).then((res) => {
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '保存数据成功'
          })
          this.dialogAuthorityVisible = false
          window.location.reload()
        }
      }).finally(() => {
        this.loading = false
      })
    },

    closeHandle() {
      this.dialogRemarkVisible = false
    }
  }
}
</script>

<style lang="scss" scoped>
.width {
  width: 250px;
}
</style>
