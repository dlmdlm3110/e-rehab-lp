import React from 'react';

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}