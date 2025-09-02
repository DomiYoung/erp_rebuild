<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-12-30 15:36:19
 * @LastEditors: your name
 * @LastEditTime: 2022-06-28 17:41:11
-->
<template>
  <div class="sp-detail">
    <el-container class="standard_approve_template-container">
      <el-main>
        <ul
          v-if="jjflowTrackList && jjflowTrackList.length > 0"
          class="approve_list"
        >
          <li
            v-for="(item, index) in jjflowTrackList"
            :key="index"
            class="approve_item"
          >
            <div
              :class="{
                approve_item_box: true,
                flex_start_start: true,
                'sp-timeline-item__node--current': item.node_status_type === 1,
                'sp-timeline-item__node--history': item.node_status_type === 0,
                'sp-timeline-item__node--danger': item.operation_result === 1,
              }"
              :node_name="
                cnEnNameFormat(
                  `${
                    item['emp_name']
                      ? item['emp_name']
                      : item['emp_list'] &&
                        item['emp_list'].length >= 1 &&
                        item['emp_list'][0]['user_name']
                  }`
                )
              "
            >
              <div style="width: 100%">
                <div>
                  <div
                    v-if="index !== jjflowTrackList.length - 1"
                    class="approve_line"
                  ></div>
                  <div style="display: flex; width: 100%">
                    <div class="approve_info sp-detail-content-info">
                      <div class="flex-row-between">
                        <p class="mg_0 sp-detail-node__status--text color555">
                          {{ item["node_name"] }}
                        </p>
                        <p class="mg_0 sp-detail-node__status--text">
                          {{ parseTime(item["op_time"]) }}
                        </p>
                      </div>
                      <p class="mg_0 sp-detail-node__status--text">
                        <template v-if="item.node_type === 3 && item.emp_list && item.emp_list.length > 0 ">
                          <CopyToRecipients
                            :recipients="item.emp_list"
                            :node-type="item.node_type"
                          />
                        </template>
                        <template v-else>
                          <span>{{
                            !item["emp_name"]
                              ? joinEmpName(item)
                              : item["emp_name"]
                          }}</span>
                          <span
                            :class="[
                              item.operation_result === 0
                                ? 'success-color'
                                : item.operation_result === 1
                                  ? 'danger-color'
                                  : '',
                            ]"
                          >
                            {{
                              item["action_type_name"]
                                ? item["action_type_name"]
                                : ""
                            }}
                          </span>
                        </template>
                      </p>
                    </div>
                  </div>
                </div>
                <div style="margin: 5px 20px 0 25px">
                  <p
                    v-if="item.remark && item.node_type !== 3"
                    class="mg_0 sp-detail-node__status--text remark_text"
                  >
                    {{ item["remark"] }}
                  </p>
                </div>
              </div>
            </div>
          </li>
        </ul>
        <div v-else class="emptyData">
          <span> 暂无审批数据 </span>
        </div>
      </el-main>
      <el-footer class="footer">
        <ApproveBtnGroup
          v-if="isShowSpBtn && jjflowTrackList && jjflowTrackList.length > 0"
          v-bind="$attrs"
          :id="id"
          ref="approveBtnGroup"
          :is-approve-show-top-slot="isApproveShowTopSlot"
          :is-reject-show-top-slot="isRejectShowTopSlot"
          :modular_key="modular_key"
          :back-btn-disable="backBtnDisable"
          :is-show-btn="
            isShowSpBtn && jjflowTrackList && jjflowTrackList.length > 0
          "
          @spBtnOprFunc="spBtnOprFunc"
        >
          <template
            v-if="$slots.approve_header_content"
            slot="approve_header_content"
          >
            <slot name="approve_header_content"></slot>
          </template>
        </ApproveBtnGroup>
      </el-footer>
    </el-container>
  </div>
</template>

<script>
import { GetFlowTrackList } from '@/api/common'
import { parseTime, emit_dispatch } from '@/utils/index'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import CopyToRecipients from './components/CopyToRecipients'
export default {
  name: 'StandardApproveTemplate',
  components: {
    ApproveBtnGroup,
    CopyToRecipients
  },
  directives: {},
  inject: {
    returnIsRefreshJJflow: {
      default: () => () => false
    }
  },
  props: {
    modular_key: {
      type: [String, Number],
      default: ''
    },
    id: {
      type: [String, Number],
      default: ''
    },
    // 是否显示审批按钮
    isShowSpBtn: {
      type: Boolean,
      default: true
    },
    // 是否显示继续审核按钮
    // isShowBtnContinueApprove: {
    //   type: Boolean,
    //   default: false
    // },
    // 是否调用获取审批流程接口
    isGetJJflowTrack: {
      type: Boolean,
      default: true
    },
    // 父组件名称
    parentComponentName: {
      type: [String],
      default: ''
    },
    // 同意是否显示顶部插槽
    isApproveShowTopSlot: {
      type: Boolean,
      default: false
    },
    // 驳回是否显示顶部插槽
    isRejectShowTopSlot: {
      type: Boolean,
      default: false
    },
    // 是否展示退回按钮
    backBtnDisable: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      jjflowTrackList: []
    }
  },
  computed: {
    // 是否刷新审批流
    isRefreshJJflow() {
      return this.returnIsRefreshJJflow()
    }
  },
  watch: {
    id: {
      handler: function(newVal, oldVal) {
        if (newVal && +newVal !== +oldVal) {
          this.isGetJJflowTrack && this.getjjFlowTrack()
        }
      },
      deep: true,
      immediate: true
    },
    isGetJJflowTrack: {
      handler: function(newVal, oldVal) {
        if (!newVal) {
          this.jjflowTrackList = []
        }
      },
      deep: true,
      immediate: true
    },
    // 是否刷新审批流
    isRefreshJJflow: {
      handler: function(newVal, oldVal) {
        if (newVal) {
          this.isGetJJflowTrack && this.getjjFlowTrack()
        }
      },
      deep: true,
      immediate: true
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {},
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.$on('refresh_flow_notice', (data) => {
      console.log('孙子组件接收到广播信息', data)
    })
  },
  destroyed() {},
  methods: {
    parseTime,
    emit_dispatch,
    getjjFlowTrack() {
      this.jjflowTrackList = []
      if (!this.modular_key) return false
      GetFlowTrackList({
        biz_order_id: this.id,
        modular_key: this.modular_key
      }).then(async(response) => {
        if (+response.data.res_status_code === 0) {
          const res_content = response.data.res_content
          this.jjflowTrackList = res_content
          const obj = this.jjflowTrackList.find(
            (item) => item.node_status_type === 1
          )
          this.$emit('nextApproval', obj)
          this.emit_dispatch(
            this.parentComponentName,
            'initJJflowPropData',
            {
              data: {},
              isInit: true
            }
          )
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 审批回调事件
     * @param {*}
     * @return {*}
     */
    spBtnOprFunc(data) {
      this.$emit('spBtnOprFunc', data)
    },
    /**
     * @description: 中文英文名称格式化
     * @param {*}
     * @return {*}
     */
    cnEnNameFormat(str) {
      return str
    },
    /**
     * @description: 名字组装 拼接
     * @param {*}
     * @return {*}
     */
    joinEmpName(item) {
      const { emp_type, emp_list } = item
      let str = ''

      // emp_type 0 或签 1 会签
      const arr = emp_list.map((item) => item['user_name'])
      str = arr.join(`${emp_type > 0 ? '+' : '/'}`)

      if (emp_list.length > 1) {
        str += ` ( ${emp_type > 0 ? '会签' : '或签'} )`
      }
      return str
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang="scss" scoped>
.approve_list {
  margin: 0;
  padding: 0;
  font-size: 13px;
  .approve_item {
    list-style: none;
    border-bottom: 1px #d7d7d7 dashed;
    .approve_item_box {
      margin: 0 0 0 20px;
      padding: 20px 0;
      position: relative;
    }
    .approve_line {
      width: 1px;
      border: 1px dashed #d7d7d7;
      height: 100%;
      position: absolute;
    }
    .avatar {
      width: 50px;
      height: 50px;
      background: #c3c3c3;
      border-radius: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      margin: -5px 0 0 0;
      position: absolute;
    }
    .approve_info {
      // width: 380px;
      margin: 0 5px 0 25px;
    }
    .approve_item_box {
      &.sp-timeline-item__node--current {
        & .approve_line {
          border-style: solid;
        }
        &:after {
          background: #7fbc63;
          border-color: #7fbc63;
        }
      }
      &.sp-timeline-item__node--history {
        & .approve_line {
          border-style: solid;
        }
        &:after {
          background: #02a7f0;
          border-color: #02a7f0;
        }
      }
      &.sp-timeline-item__node--danger {
        & .approve_line {
          border-style: solid;
        }
        &:after {
          background: #f56c6c;
          border-color: #f56c6c;
        }
      }
      &:after {
        content: attr(node_name);
        width: 40px;
        height: 40px;
        background: #c3c3c3;
        border-radius: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        margin: -5px 0 0 -20px;
        font-size: 12px;
        position: absolute;
        color: #fff;
      }
    }
    .sp-detail-content-time,
    .sp-detail-node__status--text {
      color: #7f7f7f;
      &.color555 {
        color: #555;
      }
    }
    .approve_info {
      flex: 1;
    }
    .sp-detail-content-info {
      p:not(:last-child) {
        margin-bottom: 6px;
      }
    }
  }
}
.emptyData {
  height: 60px;
  text-align: center;
  line-height: 60px;
  font-size: 12px;
  color: #909399;
}
.success-color {
  color: #67c23a;
}
.danger-color {
  color: #f56c6c;
}
.remark_text {
  padding: 5px;
  display: inline-block;
  background: #f2f2f7;
  border-radius: 5px;
  width: 100%;
}
.flex-row-between {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}
@media (min-width: 980px) {
  .standard_approve_template-container {
    /deep/.approve_content {
      position: absolute;
      bottom: 10px;
      right: 0;
    }
    /deep/.el-main {
      height: calc(100vh - 260px);
      overflow-y: auto;
      overflow-x: hidden;
      padding: 0;
    }
    ul {
      width: 98%;
    }
    .el-footer {
      position: relative;
      padding: 20px 0;
    }
  }
}
@media (max-width: 980px) {
  .sp-detail {
    /deep/.el-footer {
      position: fixed;
      left: 0;
      right: 30;
      bottom: 0;
      width: 96%;
    }
    /deep/.approve_content{
    position: absolute;
    bottom: 10px;
    right: 0;
  }
  }
  .standard_approve_template-container {
    /deep/.el-main {
      overflow-y: auto;
      overflow-x: hidden;
      padding: 0;
    }
  }
}
</style>
