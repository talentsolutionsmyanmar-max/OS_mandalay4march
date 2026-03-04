import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Injectable()
export class AppService {
  constructor(private prisma: PrismaService) {}

  // Companies
  async getCompanies() {
    return this.prisma.company.findMany({
      include: { jobs: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createCompany(data: { name: string; industry?: string }) {
    return this.prisma.company.create({ data });
  }

  // Candidates
  async getCandidates() {
    return this.prisma.candidate.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async createCandidate(data: { firstName: string; lastName: string; email: string }) {
    return this.prisma.candidate.create({ data });
  }

  // Jobs
  async getJobs() {
    return this.prisma.job.findMany({
      include: { company: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createJob(data: { title: string; companyId: string; description?: string }) {
    return this.prisma.job.create({ data });
  }

  // Content
  async getContent() {
    return this.prisma.content.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async createContent(data: { title: string; body?: string; type?: string }) {
    return this.prisma.content.create({ data });
  }

  // Stats
  async getStats() {
    const [companies, candidates, jobs, content] = await Promise.all([
      this.prisma.company.count(),
      this.prisma.candidate.count(),
      this.prisma.job.count(),
      this.prisma.content.count(),
    ]);

    return {
      companies,
      candidates,
      jobs,
      content,
      timestamp: new Date().toISOString(),
    };
  }
}
