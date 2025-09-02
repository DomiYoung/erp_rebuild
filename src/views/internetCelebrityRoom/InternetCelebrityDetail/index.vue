<template>
  <!-- 红人详情 -->
  <div v-loading="loading" class="padding-10-container">
    <el-row>
      <el-col>
        <el-avatar>
          <img v-if="formPaper.head_img" :src="formPaper.head_img" />
          <span v-else>{{ avatarText }}</span>
        </el-avatar>
        <span>{{ formPaper.nick_name }}</span>
        <el-tag v-if="formPaper.company_short_name">{{
          formPaper.company_short_name
        }}</el-tag>
        <el-tag v-else>{{ formPaper.company_id_name }}</el-tag>
        <el-tag>{{
          formPaper.worked_before == 1 ? "有合作" : "无合作"
        }}</el-tag>
        <el-tag v-if="formPaper.in_blacklist == 1">黑名单</el-tag>
        <el-button
          v-if="
            formPaper.in_blacklist == 0 &&
              checkPermissionByMeta(
                'blackList',
                this.$route.meta.page_functions
              ) == '9'
          "
          @click="moveToBlacklist(formPaper)"
        >移入黑名单</el-button
        >
        <el-button
          v-if="
            formPaper.in_blacklist == 1 &&
              checkPermissionByMeta(
                'moveOut',
                this.$route.meta.page_functions
              ) == '9'
          "
          @click="moveOutBlacklist(formPaper)"
        >移出黑名单</el-button
        >
        <el-button @click="handleCreatePlatform">添加平台信息</el-button>
        <el-button @click="handleAddContacts">添加联系人</el-button>
        <el-button @click="handleAddOrganization">添加结算公司</el-button>
      </el-col>
    </el-row>
    <el-row>
      <el-col>
        <el-tabs v-trim v-model="activeName" type="card">
          <el-tab-pane
            label="红人信息"
            name="InternetCelebrityInfo"
          ><InternetCelebrityInfo
            :obj-info="formPaper"
            @refresh="getList"
          /></el-tab-pane>
          <el-tab-pane label="平台" name="Platform">
            <keep-alive>
              <InternetCelebrityInfoPlatform
                v-if="activeName == 'Platform'"
                ref="InternetCelebrityInfoPlatform"
                :obj-info="formPaper"
              />
            </keep-alive>
          </el-tab-pane>
          <!-- todo 暂未开发 -->
          <!-- <el-tab-pane label="签约" name="first">角色管理</el-tab-pane>
          <el-tab-pane label="客商" name="second">定时任务补偿</el-tab-pane>
          <el-tab-pane label="对账单" name="third">定时任务补偿</el-tab-pane> -->
          <el-tab-pane label="合作记录" name="Promotion">
            <keep-alive>
              <InternetCelebrityPlatformPromotion
                v-if="activeName == 'Promotion'"
                ref="InternetCelebrityPlatformPromotion"
                :celebrity_id="formPaper.id"
                :type="'celebrity'"
              />
            </keep-alive>
          </el-tab-pane>
          <el-tab-pane label="带货效果" name="dhEffect">
            <keep-alive>
              <InternetCelebrityDhEffect
                v-if="activeName == 'dhEffect'"
                ref="InternetCelebrityDhEffect"
                :celebrity_id="formPaper.id"
              />
            </keep-alive>
          </el-tab-pane>
          <el-tab-pane label="联系人" name="InternetCelebrityContacts">
            <keep-alive>
              <InternetCelebrityContacts
                v-if="activeName == 'InternetCelebrityContacts'"
                :obj-info="formPaper"
                :is-bd="false"
              />
            </keep-alive>
          </el-tab-pane>
          <el-tab-pane label="BD" name="InternetCelebrityBDInfo">
            <keep-alive>
              <InternetCelebrityBDInfo
                v-if="formPaper.id"
                ref="InternetCelebrityBDInfo"
                :celebrity_id="formPaper.id"
              />
            </keep-alive>
          </el-tab-pane>
          <el-tab-pane
            v-if="
              (formPaper.is_inside&&
                checkPermissionByMeta(
                  'isInsideHTInfo',
                  this.$route.meta.page_functions
              ) == '9')||(!formPaper.is_inside&&
                checkPermissionByMeta(
                  'notInsideHTInfo',
                  this.$route.meta.page_functions
              ) == '9')
            "
            label="合同信息"
            name="InternetCelebrityHTInfo">
            <InternetCelebrityHTInfo
              v-if="formPaper.id"
              ref="InternetCelebrityBDInfo"
              :celebrity_id="formPaper.id"
              :is_inside="formPaper.is_inside"
            />
          </el-tab-pane>
          <el-tab-pane label="结算公司" name="seven">
            <keep-alive>
              <RedOrganizationList
                v-if="formPaper.id"
                ref="RedOrganizationList"
                :celebrity_id="formPaper.id"
              />
            </keep-alive>
          </el-tab-pane>
          <el-tab-pane label="操作记录" name="Log">
            <Log
              v-if="formPaper.id"
              :in-dialog="false"
              :id="formPaper.id"
              title="操作记录"
              type="celebrity_info_tbl"
            />
          </el-tab-pane>
        </el-tabs>
      </el-col>
    </el-row>
    <InternetCelebrityPlatformCreate
      v-if="formPaper.id"
      ref="InternetCelebrityPlatformCreate"
      :celebrity_id="formPaper.id"
      :celebrity_name="formPaper.nick_name"
      @getList="getDetail"
    />
    <CreateContacts
      ref="CreateContacts"
      :celebrity-id="formPaper.id"
      :celebrity-name="formPaper.nick_name"
      @handleSuccess="getList"
    />
    <AddRedOrganization ref="AddRedOrganization" :operate-type="0" :celebrity_id="formPaper.id" @refreshList="getDetailHrOrganList" />
  </div>
</template>

<script>
import {
  GetCelebrityLibraryInfo,
  AddCelebrityBlackList,
  RemoveCelebrityBlackList
} from '@/api/internetCelebrityRoom/internetCelebrityLibrary'
import InternetCelebrityInfo from './components/InternetCelebrityInfo'
import InternetCelebrityInfoPlatform from './components/InternetCelebrityInfoPlatform'
import InternetCelebrityBDInfo from './components/InternetCelebrityBDInfo'
import InternetCelebrityPlatformCreate from '../InternetCelebrityPlatform/components/InternetCelebrityPlatformCreate'
import InternetCelebrityPlatformPromotion from '../InternetCelebrityPlatform/components/InternetCelebrityPlatformPromotion'
import Log from '@/components/Log'
import InternetCelebrityContacts from '../components/InternetCelebrityContacts'
import CreateContacts from '../components/CreateContacts'
import InternetCelebrityDhEffect from '../components/InternetCelebrityDhEffect'
import AddRedOrganization from './components/AddRedOrganization'
import RedOrganizationList from './components/RedOrganizationList'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import InternetCelebrityHTInfo from './components/InternetCelebrityHTInfo'

export default {
  name: 'InternetCelebrityDetail',
  components: {
    InternetCelebrityInfo,
    InternetCelebrityInfoPlatform,
    InternetCelebrityPlatformCreate,
    InternetCelebrityPlatformPromotion,
    Log,
    InternetCelebrityContacts,
    CreateContacts,
    InternetCelebrityDhEffect,
    AddRedOrganization,
    InternetCelebrityBDInfo,
    InternetCelebrityHTInfo,
    RedOrganizationList
  },
  props: {},
  data() {
    return {
      formPaper: {},
      activeName: 'InternetCelebrityInfo',
      loading: false
    }
  },
  computed: {
    avatarText() {
      if (this.formPaper.nick_name && this.formPaper.nick_name.length >= 2) {
        return this.formPaper.nick_name.slice(0, 2)
      } else {
        return this.formPaper.nick_name
      }
    }
  },
  mounted() {
    this.getList()
  },
  methods: {
    checkPermissionByMeta,
    getList() {
      this.loading = true
      const id = this.$route.query.id
      GetCelebrityLibraryInfo({ id }).then(response => {
        this.loading = false
        if (response.data.res_status_code == 0) {
          this.formPaper = Object.assign({}, response.data.res_content)
          // this.$nextTick(() => {
          //   this.getDetail();
          // });
          this.resetFormdata(this.formPaper)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getDetail() {
      this.$refs['InternetCelebrityInfoPlatform'] && this.$refs['InternetCelebrityInfoPlatform'].getList()
      this.$refs['InternetCelebrityBDInfo'] && this.$refs['InternetCelebrityBDInfo'].getList()
    },
    getDetailHrOrganList() {
      this.$refs['RedOrganizationList'].getList()
    },
    // 移入黑名单
    moveToBlacklist(obj) {
      this.$prompt('移入原因', '移入黑名单', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputType: 'textarea'
      })
        .then(({ value }) => {
          AddCelebrityBlackList({
            id: obj.id,
            reason: value
          }).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message.success('移入成功')
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },
    // 移出黑名单
    moveOutBlacklist(obj) {
      RemoveCelebrityBlackList({
        id: obj.id
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message.success('移出成功')
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 添加平台信息
    handleCreatePlatform() {
      this.$refs['InternetCelebrityPlatformCreate'].handleOpen()
    },
    // 添加联系人
    handleAddContacts() {
      if (this.$refs.CreateContacts) {
        this.$refs.CreateContacts.handleDiaOpen()
      }
    },
    // 添加结算公司
    handleAddOrganization() {
      this.$refs.AddRedOrganization && this.$refs.AddRedOrganization.handleDiaOpen()
    },
    resetFormdata(object) {
      for (const key in object) {
        const element = object[key]
        if (!element) {
          object[key] = null
        }
        if (key == 'sex' && !element) {
          object[key] = '0'
        }
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.padding-10-container {
  padding: 10px;
}
/deep/ .el-avatar {
  width: 70px;
  height: 70px;
  line-height: 70px;
  vertical-align: middle;
  margin-right: 10px;
  background: #688cf5;
  font-size: 18px;
}
.el-row {
  margin-bottom: 10px;
}
/deep/.el-card__header {
  padding: 10px 20px;
}
</style>
